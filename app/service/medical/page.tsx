import type { Metadata } from "next";
import { MedicalChoiceGrid, ServicePageHeader } from "@/components/service/service-page";
import { createPageMetadata } from "@/lib/seo/metadata";
export const metadata: Metadata = createPageMetadata({
  title: "의료",
  description: "의료진과 환자를 위한 공동법률사무소 한결의 의료분쟁 법률 서비스를 안내합니다.",
  path: "/service/medical",
});
export default function Page() { return <><ServicePageHeader routeKey="serviceMedical" /><MedicalChoiceGrid items={[
  { href: "/service/medical/doctor", image: "/images/services/portrait-friendly-doctor-isolated-gray.jpg", title: "의료진을 위한" },
  { href: "/service/medical/patient", image: "/images/services/close-up-nurse-comforting-ill-patient-hospital-ward.jpg", title: "환자를 위한" },
]} /></>; }
