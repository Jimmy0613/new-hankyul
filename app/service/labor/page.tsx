import type { Metadata } from "next";
import { PracticeOverview } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "노무",
  description: "부당해고, 임금, 퇴직금, 직장 내 괴롭힘 등 인사·노무 분쟁에 대응합니다.",
  path: "/service/labor",
});
export default function Page() { return <PracticeOverview routeKey="serviceLabor" image="/images/services/labor.jpg" imageAlt="노무 업무" statements={[
  { title: "인사·노무 분쟁은 전략적으로 대응해야 합니다.", body: "인사노무 분야는 단순한 근로관계의 문제가 아니라, 민사·형사 등의 복합적으로 얽힌 법률분쟁이므로 각 사건의 핵심 쟁점을 정확하게 분석하고 전략적으로 대응할 필요가 있습니다." },
  { title: "다양한 사건 경험을 토대로 전략을 수립합니다.", body: "인사노무 분쟁은 노동위원회 구제신청, 민사소송, 형사절차 등 다양한 절차가 존재합니다. 각 사건의 성격에 맞는 적절한 절차를 선택하고 법률적 판단과 함께 실제 분쟁 해결 가능성을 고려하여 각 사안에 적합한 전략을 세워 대응합니다." },
  { title: "부당해고부터 임금·직장 내 갈등까지 현실적인 해결책을 제시합니다.", body: "공동법률사무소 한결은 실무 경험을 바탕으로 부당해고, 징계처분, 임금 및 퇴직금 청구, 직장 내 갈등과 관련된 분쟁 등 인사·노무 전반에 걸친 사건에 대해 사실관계를 면밀히 검토하고 의뢰인의 상황과 목표를 충분히 고려하여 현실적인 해결 방향을 제시합니다." },
]} details={["임금청구", "부당해고", "직장내괴롭힘", "업무상 질병, 산업재해", "기타 노동 관련 사건"]} />; }
