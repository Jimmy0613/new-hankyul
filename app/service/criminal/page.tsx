import type { Metadata } from "next";
import { PracticeOverview } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "형사",
  description: "경찰 조사부터 검찰 수사와 재판까지 형사 사건 전 과정을 일관되게 대응합니다.",
  path: "/service/criminal",
});
export default function Page() { return <PracticeOverview routeKey="serviceCriminal" image="/images/services/criminal.png" imageAlt="형사 업무" imageFirst statements={[
  { title: "형사 사건은 초기 대응이 결과를 좌우합니다.", body: "한결은 사건 접수 단계부터 신속하고 체계적으로 대응합니다. 사건 초기 변론 전략 수립부터 경찰 조사, 검찰 수사, 법원 단계에 이르기까지 전 과정을 일관되게 관리합니다." },
  { title: "한결의 강점은 사건의 본질을 정확히 파악하는 분석력입니다.", body: "사건의 본질이 사실관계 다툼에 있는지, 법리다툼에 있는지 여부에 따라 변론 전략은 크게 달라집니다. 한결은 다양한 시각으로 사건의 쟁점을 면밀히 검토하고, 사소한 부분도 놓치지 않도록 치밀하게 대응합니다." },
  { title: "수많은 성공사례가 이를 입증합니다.", body: "한결은 풍부한 실무 경험과 치밀한 전략을 바탕으로 의뢰인에게 현실적이고 유리한 해결책을 제시하는, ‘젊고 강한’ 변호사들입니다." },
]} details={["성범죄(강간, 강제추행, 통신매체이용음란, 성매매 등)", "교통범죄(음주운전, 위험운전치사상, 도주치사상 등)", "마약(대마, 향정)", "재산범죄(사기, 보이스피싱, 횡령, 배임 등)", "형사일반(폭행, 상해, 명예훼손 등)", "보험사기"]} />; }
