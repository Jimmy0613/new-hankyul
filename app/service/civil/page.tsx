import type { Metadata } from "next";
import { PracticeOverview } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "민사",
  description: "계약서 검토와 내용증명부터 손해배상, 임대차 등 민사소송까지 체계적으로 대응합니다.",
  path: "/service/civil",
});
export default function Page() { return <PracticeOverview routeKey="serviceCivil" image="/images/services/civil.jpg" imageAlt="민사 업무" statements={[
  { title: "정확한 법리와 치밀한 대응이 결과를 좌우합니다.", body: "물품대금이나 임대차계약, 대여금반환 등 각종 계약 위반에 따른 분쟁이나 상대방의 불법행위로 인한 손해배상 사건은 권리관계의 정리와 증거 확보가 중요하므로 초기 단계에서 자료 확보와 전략 설정이 필요합니다." },
  { title: "축적된 실무 경험으로 의뢰인이 원하는 결과를 만들어냅니다.", body: "다수의 민사 사건을 수행해 온 경험을 바탕으로 사건의 구조와 핵심 쟁점을 정확히 파악합니다. 사건별 특성을 세심하게 검토하면서 기계적인 대응이 아닌 개별 사안에 맞춘 전략을 수립하며 의뢰인의 상황과 목표를 충분히 고려하여 현실적인 해결 방향을 제시합니다." },
  { title: "한결은 계약서 검토부터 소송까지 체계적으로 대응합니다.", body: "2인의 대표변호사가 상담부터 사건 종결까지 직접 대응하면서 계약서 검토, 내용증명 작성부터 소송까지 체계적으로 대응하여 의뢰인의 비용과 시간을 최소화하면서 최적의 결과를 도출합니다." },
]} details={["임대차보증금반환", "매매대금", "공사대금", "위약금", "부동산 인도", "폭행 등 불법행위로 인한 손해배상", "내용증명, 조정신청, 합의 등", "기타 민사 사건"]} />; }
