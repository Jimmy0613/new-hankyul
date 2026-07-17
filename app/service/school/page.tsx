import type { Metadata } from "next";
import { ServiceIntro, ServicePageHeader, ServiceSection } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "학교폭력",
  description: "학교폭력 사안 조사, 심의위원회, 행정심판·행정소송과 관련 민·형사 사건에 대응합니다.",
  path: "/service/school",
});
export default function Page() { return <><ServicePageHeader routeKey="serviceSchool" /><ServiceIntro><h2>학교폭력은 단순한 갈등이 아닙니다. 올바른 대응이 아이의 미래를 지킵니다.</h2><p>의뢰인과 충분히 소통하며 사건을 바로잡고, <strong>결과까지 책임지는 법률 대응</strong>을 약속합니다.</p></ServiceIntro>
  <ServiceSection title="학교폭력대책심의위원회" paragraphs={["소위 ‘학폭위’라 불리는 절차입니다. 피해관련학생과 가해관련학생의 진술을 참고하여 신고된 행위가 학교폭력에 해당하는지 판단하고, 학교폭력에 해당한다면 관련학생들에게 어떤 조치를 내릴지 결정합니다.", "한결은 - 사안 접수 직후부터 학생/학부모 의견서 작성 자문, 사안조사 동행, 대리인 의견서 작성, 학교폭력대책심의위원회 동행까지 모든 과정을 함께합니다."]} image="/images/services/school1.jpg" imageAlt="학교폭력대책심의위원회" />
  <ServiceSection title="행정심판 · 행정소송" paragraphs={["학교폭력대책심의위원회(학폭위) 조치결정에 대한 이의신청 절차입니다.", "한결은 – 300건 이상의 실제 사례를 기반으로 해당 조치 결정의 적정성 여부를 판단하고, 조치 결정의 절차적, 실체적 위법이 발견되면 행정심판 및 행정소송을 통해 이를 적극적으로 다투어 의미 있는 성과를 내고 있습니다."]} image="/images/services/school2.jpg" imageAlt="행정심판과 행정소송" />
  <ServiceSection title="관련 민 · 형사사건" paragraphs={["학교폭력 사안과는 별도로 형사고소나 민사소송이 진행되는 경우가 있습니다. 한결은 피해학생을 위한 형사고소 및 민사소송 제기를 지원하며, 가해학생의 경우 형사사건과 민사소송에서 효과적으로 대응하고 방어할 수 있는 전략을 마련합니다."]} image="/images/services/school3.png" imageAlt="학교폭력 관련 민사 및 형사사건" />
</>; }
