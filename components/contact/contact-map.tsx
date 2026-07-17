import styles from "./contact.module.css";

const mapUrl = "https://map.kakao.com/?urlX=427137&urlY=1095283&urlLevel=3&map_type=TYPE_MAP&map_hybrid=false";
const mapDocument = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>html,body{margin:0;width:100%;height:100%;overflow:hidden}#daumRoughmapContainer1771675105947{width:100%!important;height:400px}</style>
    <script class="daum_roughmap_loader_script" src="https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js"><\/script>
  </head>
  <body>
    <div id="daumRoughmapContainer1771675105947" class="root_daum_roughmap root_daum_roughmap_landing"></div>
    <script>
      new daum.roughmap.Lander({timestamp:"1771675105947",key:"i6zxdpnitw8",mapWidth:"100%",mapHeight:"400"}).render();
    <\/script>
  </body>
</html>`;

export function ContactMap() {
  return <div className={styles.mapFrame}>
    <iframe
      className={styles.mapEmbed}
      srcDoc={mapDocument}
      title="공동법률사무소 한결 카카오맵 위치 지도"
      loading="lazy"
      allowFullScreen
    />
    <div className={styles.mapFooter}><span>카카오맵</span><a href={mapUrl} target="_blank" rel="noopener noreferrer">지도 크게 보기 <span aria-hidden="true">↗</span><span className="srOnly">(새 창)</span></a></div>
  </div>;
}
