import type { Metadata } from "next";
import { MedicalSwitchLink, ServiceIntro, ServicePageHeader, ServiceSection } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "의료진을 위한 의료분쟁 대응",
  description: "간호사 출신 변호사가 진료기록을 직접 분석하여 의료진의 형사·민사·행정 사건에 대응합니다.",
  path: "/service/medical/doctor",
});

export default function Page() {
  return <><ServicePageHeader routeKey="serviceDoctor" /><main><ServiceIntro><h2>의료소송의 핵심은 진료기록부입니다.</h2><p>한결은 비법률가에게 진료기록부를 맡기지 않고, <strong>간호사 출신 변호사</strong>가 직접 분석합니다.</p></ServiceIntro>
    <ServiceSection title="형사" paragraphs={[
      "의료인에 대한 가장 흔한 형태의 형사 처벌 유형은 보통 허위 및 과장 광고, 진료 거부 등 의료법 위반과 보건범죄단속에관한특별조치법, 응급의료에관한법률 등 관련 법령을 위반한 경우입니다.",
      "또한 진료상 과실로 인해 환자의 생명, 신체에 위해를 가할 경우 형법상 업무상 과실치사상죄로 규율되는 사건도 의료법 위반 사건에 포함됩니다.",
      "형사 처벌을 받는 경우 형사처벌로 그치는 것이 아니라 자격정지 등 행정처분을 받을 수 있다는 점을 유의해야 합니다.",
    ]} image="/images/services/medical_criminal.jpg" imageAlt="의료 형사 업무" details={["업무상과실치사상", "무면허 의료 행위", "진료기록부 허위 작성", "대리처방", "진료거부", "마약류 오남용 처방", "리베이트 수수 등"]} />
    <ServiceSection title="민사" paragraphs={[
      "환자측에서 진료 중 과실, 설명의무위반 등을 주장하며 손해배상을 청구하는 경우 이에 대한 적극적인 대응이 필요합니다. 재판부를 설득하기 위해 의학적 근거를 법리에 맞게 주장할 필요가 있으므로 의료현장에 대한 이해와 법적 지식을 갖춘 변호사를 찾아 의료소송을 맡기셔야 합니다.",
      "이외에도 한국의료분쟁조정중재원, 한국소비자원 등 중재기관을 통한 조정 사건에 대해서도 아무런 준비 없이 사건에 대응하여서는 안되고, 변호사와 함께 사건에 대응하시거나, 반드시 한 번은 변호사와 상담을 받아 잘못된 방향으로 사건이 진행되는 것을 막아야 합니다.",
    ]} image="/images/services/medical_civil.jpg" imageAlt="의료 민사 업무" details={["수술 후 합병증 발생", "설명의무 위반", "항암치료 후 합병증 발생", "성형외과 / 피부과 시술 후 부작용 및 후유 장애 분쟁", "치과 치료 후 합병증 발생 등"]} />
    <ServiceSection title="행정" paragraphs={[
      "행정소송이란 행정청의 위법한 처분이나 부작위, 행정심판 재결로 인해 권리나 이익을 침해받은 국민이 법원에 제기하는 권리구제 절차를 말합니다.",
      "의료인에 대한 흔한 형태의 행정처분 유형은 진료비허위청구나 부당청구에 따른 자격정지(의료인) 또는 업무정지(의료기관)처분이 있습니다. 이외에 의료법 위반이나 관련 법령 위반에 따른 자격정지 등이 있으며, 보험급여비용삭감처분 취소소송 등도 빈번합니다.",
    ]} image="/images/services/medical_admin.jpg" imageAlt="의료 행정 업무" details={["현지조사 대응", "업무정지 처분/자격정지 처분에 대한 대응", "집행정지", "취소소송 등"]} />
    <MedicalSwitchLink href="/service/medical/patient" image="/images/services/close-up-nurse-comforting-ill-patient-hospital-ward.jpg">환자를 위한</MedicalSwitchLink>
  </main></>;
}
