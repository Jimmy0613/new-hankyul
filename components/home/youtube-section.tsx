"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { officialSocialUrl, social } from "@/data/social";
import { readVideoList, type Video } from "@/lib/youtube/model";
import styles from "./youtube-section.module.css";

export function YoutubeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [videos, setVideos] = useState<readonly Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [position, setPosition] = useState({ start: true, end: false, first: 1 });
  const channelUrl = officialSocialUrl(social.youtubeUrl, "youtube");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !channelUrl) return;
    const controller = new AbortController();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timeout = setTimeout(() => controller.abort(), 8000);
      void fetch("/api/youtube", { signal: controller.signal }).then(async (response) => {
        if (!response.ok) return;
        const list = readVideoList(await response.json());
        if (list) setVideos(list.videos);
      }).catch(() => undefined).finally(() => {
        clearTimeout(timeout);
        setLoading(false);
      });
    }, { rootMargin: "300px" });
    observer.observe(section);
    return () => { observer.disconnect(); controller.abort(); clearTimeout(timeout); };
  }, [channelUrl]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(motion.matches);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    onMotion();
    onVisibility();
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const cards = Array.from(track.children) as HTMLElement[];
    const fullyVisible = cards.filter((card) => {
      const rect = card.getBoundingClientRect();
      return rect.left >= bounds.left - 2 && rect.right <= bounds.right + 2;
    });
    setActiveId((current) => current && !fullyVisible.some((card) => card.dataset.videoId === current) ? null : current);
    setPosition({ start: track.scrollLeft < 2, end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2, first: Math.max(1, cards.indexOf(fullyVisible[0]) + 1) });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [videos, measure]);

  const move = useCallback((direction: number, wrap = false) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !(card instanceof HTMLElement)) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    track.scrollTo({ left: wrap && atEnd ? 0 : track.scrollLeft + direction * (card.offsetWidth + gap), behavior: reducedMotion ? "instant" : "smooth" });
  }, [reducedMotion]);

  const running = autoEnabled && !reducedMotion && !hovered && !focused && !activeId && inView && tabVisible;
  useEffect(() => {
    if (!running || videos.length < 2) return;
    const timer = setInterval(() => move(1, true), 6000);
    return () => clearInterval(timer);
  }, [running, videos.length, move]);

  if (!channelUrl) return null;
  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="youtube-heading">
      <Container>
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>HANKYUL ON YOUTUBE</p><h2 id="youtube-heading">영상으로 만나는 한결</h2><p className={styles.description}>한결의 변호사가 직접 전하는 법률 이야기.</p></div>
          <a className={styles.more} href={channelUrl} target="_blank" rel="noopener noreferrer">채널 더보기 <span aria-hidden="true">↗</span><span className="srOnly"> (새 창)</span></a>
        </div>
        {loading ? <div className={styles.placeholder} role="status">최신 영상을 불러오고 있습니다.</div> : !videos.length ? (
          <div className={styles.placeholder}><p>한결의 법률 이야기를 유튜브에서 만나보세요.</p><a href={channelUrl} target="_blank" rel="noopener noreferrer">한결 유튜브 바로가기<span className="srOnly"> (새 창)</span></a></div>
        ) : (
          <div role="region" aria-roledescription="슬라이더" aria-label="한결 최신 영상" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
            <ul id="youtube-videos" ref={trackRef} className={styles.track} onScroll={measure} aria-live="off" role="list">
              {videos.map((video, index) => (
                <li key={video.id} data-video-id={video.id} className={styles.card} aria-label={`${index + 1} / ${videos.length}`}>
                  <div className={styles.media}>
                    {activeId === video.id ? (
                      <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1`} title={`${video.title} — 유튜브 영상`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                    ) : (
                      <button type="button" className={styles.play} aria-label={`${video.title} 재생`} onClick={() => { setActiveId(video.id); setAutoEnabled(false); }}>
                        {/* External thumbnails are deliberately not proxied through a paid image service. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" width="480" height="360" />
                        <span className={styles.playIcon} aria-hidden="true">▶</span>
                      </button>
                    )}
                  </div>
                  <div className={styles.cardBody}>
                    <h3>{video.title}</h3>
                    <div className={styles.cardLinks}>
                      <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" aria-label={`${video.title} 유튜브에서 보기 (새 창)`}>유튜브에서 보기 ↗</a>
                      {activeId === video.id && <button type="button" onClick={() => { setActiveId(null); requestAnimationFrame(() => { const card = trackRef.current?.querySelector(`[data-video-id="${video.id}"]`); card?.querySelector<HTMLButtonElement>("button")?.focus(); }); }}>재생 닫기</button>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.controls}>
              <span className={styles.counter}>{String(position.first).padStart(2, "0")} <span>/ {String(videos.length).padStart(2, "0")}</span></span>
              {!reducedMotion && <button type="button" aria-pressed={!autoEnabled} onClick={() => setAutoEnabled((value) => !value)}>{autoEnabled ? "자동 넘김 정지" : "자동 넘김 시작"}</button>}
              <button type="button" aria-label="이전 영상" aria-controls="youtube-videos" disabled={position.start} onClick={() => move(-1)}>←</button>
              <button type="button" aria-label="다음 영상" aria-controls="youtube-videos" disabled={position.end} onClick={() => move(1)}>→</button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
