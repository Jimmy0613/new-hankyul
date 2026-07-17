import type { Metadata } from "next";
import { MedicalChoiceGrid, ServicePageHeader } from "@/components/service/service-page";
export const metadata: Metadata = { title: "의료" };
export default function Page() { return <><ServicePageHeader routeKey="serviceMedical" /><MedicalChoiceGrid items={[
  { href: "/service/medical/doctor", image: "/images/services/portrait-friendly-doctor-isolated-gray.jpg", title: "의료진을 위한" },
  { href: "/service/medical/patient", image: "/images/services/close-up-nurse-comforting-ill-patient-hospital-ward.jpg", title: "환자를 위한" },
]} /></>; }
