import type { Metadata } from "next";
import { PracticeOverview } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "가사",
  description: "이혼, 재산분할, 양육권, 상속 등 가사분쟁 전반에 체계적으로 대응합니다.",
  path: "/service/family",
});
export default function Page() { return <PracticeOverview routeKey="serviceFamily" image="/images/services/family.png" imageAlt="가사 업무" statements={[
  { title: "관계와 감정까지 고려하여 신중한 대응이 필요합니다.", body: "이혼과 상속 등 가족 간에 발생하는 분쟁은 관계와 감정이 얽혀 있는 만큼 단순한 법률적 다툼을 넘어 당사자에게 큰 상처와 부담을 남기는 복잡하고 민감한 문제입니다." },
  { title: "전략으로 결과를 설계합니다.", body: "감정이 앞설 수밖에 없는 상황일수록, 냉정하고 전략적인 접근이 필요합니다. 한결은 법률적 판단과 현실적 해결 가능성을 균형 있게 고려하여 맞춤형 해결책을 제시합니다." },
  { title: "이혼부터 상속까지, 가사분쟁 전반에 대해 체계적으로 대응합니다.", body: "공동법률사무소 한결은 이혼 및 사실혼 해소, 재산분할·위자료 청구, 친권 및 양육권 분쟁, 양육비 청구·감액, 상속재산 분할, 유류분 반환청구, 상속포기 및 한정승인 등 가사 전반에 걸친 사건을 체계적으로 대응합니다." },
]} details={["이혼(재산분할, 양육권, 혼인무효/취소 등)", "상속(유언, 유류분반환, 상속재산분할협의, 상속재산분할심판 등)", "친족(친생자관계, 입양, 후견, 부양료청구 등)"]} />; }
