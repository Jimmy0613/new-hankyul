/* eslint-disable @typescript-eslint/no-require-imports -- Node's built-in CJS test harness loads the actual TS modules. */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
// Test actual TypeScript modules without introducing a separate test framework.
require.extensions['.ts'] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  module._compile(result.outputText, filename);
};
const { parseYoutubeFeed, fetchYoutubeFeed } = require('../lib/youtube/feed.ts');
const { loadVideoList, HOUR } = require('../lib/youtube/cache.ts');
const { handleYoutubeRequest } = require('../lib/youtube/handler.ts');
const { social } = require('../data/social.ts');
const channel = social.youtubeChannelId;
const goodKey = `youtube:${channel}:last-good:v1`;
const attemptKey = `youtube:${channel}:attempt:v1`;
const now = 10 * HOUR;
const good = { videos: [{ id: 'abcdefghijk', title: '이전 영상', published: '2026-01-01T00:00:00.000Z' }], updatedAt: now - 2 * HOUR };
const entry = (id, published, title = '법률 &amp; 상담') => `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><published>${published}</published><media:thumbnail url="https://example.com/" /></entry>`;
const feed = (entries) => `<feed xmlns="http://www.w3.org/2005/Atom"><yt:channelId>${channel}</yt:channelId>${entries}</feed>`;
const xml = feed(entry('12345678901', '2026-12-01T00:00:00Z'));
function store(seed = {}) {
  const values = new Map(Object.entries(seed).map(([key, value]) => [key, JSON.stringify(value)]));
  return { values, reads: 0, writes: [], async get(key) { this.reads++; return values.get(key) ?? null; }, async put(...args) { this.writes.push(args); values.set(args[0], args[1]); } };
}
function edge() {
  const values = new Map();
  return { values, async open() { return { async match(key) { return values.get(key.url)?.clone(); }, async put(key, value) { values.set(key.url, value.clone()); } }; } };
}

test('Atom feed validates IDs, decodes titles, sorts and limits to six unique videos', () => {
  const entries = Array.from({ length: 9 }, (_, n) => entry(`abcdefghij${n}`, `2026-12-${String(n + 1).padStart(2, '0')}T00:00:00Z`));
  const result = parseYoutubeFeed(feed(entries.join('') + entries[8] + entry('bad', 'invalid')), channel);
  assert.equal(result.length, 6);
  assert.equal(result[0].id, 'abcdefghij8');
  assert.equal(result[0].title, '법률 & 상담');
});
test('rejects DTDs, wrong channels, truncated and oversized feeds', () => {
  for (const input of ['<!DOCTYPE feed SYSTEM "file:///etc/passwd">' + xml, xml.replace(channel, 'UCxxxxxxxxxxxxxxxxxxxxxx'), xml.slice(0, -7), 'a'.repeat(262145)]) assert.throws(() => parseYoutubeFeed(input, channel));
});
test('accepts YouTube root channelId without UC and rejects foreign entry channels', () => {
  assert.equal(parseYoutubeFeed(xml.replace(`<yt:channelId>${channel}`, `<yt:channelId>${channel.slice(2)}`), channel).length, 1);
  assert.throws(() => parseYoutubeFeed(xml.replace('<entry>', '<entry><yt:channelId>UCxxxxxxxxxxxxxxxxxxxxxx</yt:channelId>'), channel));
});
test('network response size and HTTP failures are bounded', async () => {
  let mode;
  await assert.rejects(fetchYoutubeFeed(channel, async (_, options) => {
    mode = options.redirect;
    return new Response(xml, { status: 302, headers: { Location: 'https://example.org/' } });
  }));
  assert.equal(mode, 'manual');
  await assert.rejects(fetchYoutubeFeed(channel, async () => new Response('x'.repeat(262145))));
  await assert.rejects(fetchYoutubeFeed(channel, async () => new Response('', { status: 503 })));
});
test('fresh KV list does not fetch or write', async () => {
  const db = store({ [goodKey]: { ...good, updatedAt: now } });
  const result = await loadVideoList(db, channel, { now, fetcher: () => assert.fail('unexpected RSS') });
  assert.equal(result.videos[0].id, good.videos[0].id);
  assert.equal(db.reads, 1);
  assert.equal(db.writes.length, 0);
});
test('expired list refreshes on request and persists WITHOUT TTL', async () => {
  const db = store({ [goodKey]: good });
  const result = await loadVideoList(db, channel, { now, fetcher: async () => new Response(xml) });
  assert.equal(result.videos[0].id, '12345678901');
  assert.equal(result.updatedAt, now);
  assert.equal(db.writes.length, 2);
  assert.ok(db.writes.every((args) => args.length === 2));
});
test('RSS failure preserves good data and repeated requests cannot retry/write during cooldown', async () => {
  const db = store({ [goodKey]: good });
  let fetches = 0;
  const fetcher = async () => { fetches++; throw new Error('offline'); };
  assert.deepEqual(await loadVideoList(db, channel, { now, fetcher }), good);
  for (let n = 0; n < 25; n++) assert.deepEqual(await loadVideoList(db, channel, { now: now + 1, fetcher }), good);
  assert.equal(fetches, 1);
  assert.equal(db.writes.length, 1);
  assert.deepEqual(JSON.parse(db.values.get(goodKey)), good);
});
test('failure cooldown increases 1h/2h/4h/6h; successful refresh resets it', async () => {
  const db = store({ [goodKey]: good });
  let clock = now;
  const fetcher = async () => { throw new Error('offline'); };
  for (const hours of [1, 2, 4, 6, 6]) {
    await loadVideoList(db, channel, { now: clock, fetcher });
    const attempt = JSON.parse(db.values.get(attemptKey));
    assert.equal(attempt.nextAttemptAt - clock, hours * HOUR);
    clock = attempt.nextAttemptAt;
  }
  await loadVideoList(db, channel, { now: clock, fetcher: async () => new Response(xml) });
  clock += HOUR;
  await loadVideoList(db, channel, { now: clock, fetcher });
  assert.equal(JSON.parse(db.values.get(attemptKey)).nextAttemptAt - clock, HOUR);
});
test('KV read/attempt-write failure prevents RSS, and good-list write failure returns stale data', async () => {
  const readBroken = { async get() { throw new Error('quota'); }, async put() { assert.fail('write after failed read'); } };
  assert.deepEqual(await loadVideoList(readBroken, channel, { now, fetcher: () => assert.fail('RSS after failed read') }), { videos: [], updatedAt: null });
  const db = store({ [goodKey]: good });
  db.put = async () => { throw new Error('quota'); };
  assert.deepEqual(await loadVideoList(db, channel, { now, fetcher: () => assert.fail('RSS after failed write') }), good);
  const second = store({ [goodKey]: good });
  const put = second.put.bind(second);
  second.put = async (key, value) => { if (key === goodKey) throw new Error('quota'); await put(key, value); };
  assert.deepEqual(await loadVideoList(second, channel, { now, fetcher: async () => new Response(xml) }), good);
});
test('empty feed and first-use failure do not overwrite last-good', async () => {
  const db = store({ [goodKey]: good });
  assert.deepEqual(await loadVideoList(db, channel, { now, fetcher: async () => new Response(feed('')) }), good);
  const empty = store();
  assert.deepEqual(await loadVideoList(empty, channel, { now, fetcher: async () => { throw new Error('offline'); } }), { videos: [], updatedAt: null });
});
test('disabled/missing binding and non-GET do not access cache or KV', async () => {
  const unavailable = { async open() { assert.fail('cache should not be opened'); } };
  assert.equal((await handleYoutubeRequest(new Request('https://law-hankyul.com/api/youtube'), {}, unavailable)).status, 200);
  assert.equal((await handleYoutubeRequest(new Request('https://law-hankyul.com/api/youtube', { method: 'POST' }), {}, unavailable)).status, 405);
});
test('edge cache prevents repeated KV reads, including cache-busting query strings', async () => {
  const db = store({ [goodKey]: { ...good, updatedAt: Date.now() } });
  const cache = edge();
  const env = { YOUTUBE_ENABLED: 'true', YOUTUBE_CACHE: db };
  for (let n = 0; n < 20; n++) {
    const response = await handleYoutubeRequest(new Request(`https://law-hankyul.com/api/youtube?bust=${n}`), env, cache);
    assert.equal((await response.json()).videos.length, 1);
  }
  assert.equal(db.reads, 1);
  assert.equal(db.writes.length, 0);
});
test('KV outage is circuit-broken at edge; Cache outage fails closed', async () => {
  let reads = 0;
  const db = { async get() { reads++; throw new Error('quota'); }, async put() { assert.fail('unexpected write'); } };
  const env = { YOUTUBE_ENABLED: 'true', YOUTUBE_CACHE: db };
  const cache = edge();
  for (let n = 0; n < 20; n++) await handleYoutubeRequest(new Request('https://law-hankyul.com/api/youtube'), env, cache);
  assert.equal(reads, 1);
  await handleYoutubeRequest(new Request('https://law-hankyul.com/api/youtube'), env, { async open() { throw new Error('cache outage'); } });
  assert.equal(reads, 1);
});

test('actual public feed parses when locally available (no network in tests)', { skip: !fs.existsSync('.wrangler/youtube/live-feed.xml') }, () => {
  const videos = parseYoutubeFeed(fs.readFileSync('.wrangler/youtube/live-feed.xml', 'utf8'), channel);
  assert.equal(videos.length, 6);
  console.log('Live RSS metadata verified:', videos.length, 'videos; latest published:', videos[0].published);
});
