import type { BreadcrumbItem } from "@/components/layout/breadcrumbs";

export type RouteKey =
  | "aboutHello" | "aboutTeam" | "aboutSpecial"
  | "serviceMedical" | "serviceDoctor" | "servicePatient" | "serviceSchool" | "serviceCriminal" | "serviceCivil" | "serviceFamily" | "serviceLabor"
  | "case" | "column" | "contactDirections" | "contactBook";

type RouteDefinition = Readonly<{
  eyebrow: string;
  title: string;
  breadcrumbs: readonly BreadcrumbItem[];
}>;

const about = { label: "한결 소개", href: "/about/hello" } as const;
const service = { label: "업무분야", href: "/service/medical" } as const;
const contact = { label: "상담 및 안내", href: "/contact/directions" } as const;

export const routes: Record<RouteKey, RouteDefinition> = {
  aboutHello: { eyebrow: "ABOUT HANKYUL", title: "인사말", breadcrumbs: [about, { label: "인사말" }] },
  aboutTeam: { eyebrow: "OUR TEAM", title: "구성원 소개", breadcrumbs: [about, { label: "구성원 소개" }] },
  aboutSpecial: { eyebrow: "WHY HANKYUL", title: "한결의 차별화", breadcrumbs: [about, { label: "한결의 차별화" }] },
  serviceMedical: { eyebrow: "PRACTICE", title: "의료", breadcrumbs: [service, { label: "의료" }] },
  serviceDoctor: { eyebrow: "MEDICAL DISPUTE", title: "의료진을 위한", breadcrumbs: [service, { label: "의료", href: "/service/medical" }, { label: "의료진을 위한" }] },
  servicePatient: { eyebrow: "MEDICAL DISPUTE", title: "환자를 위한", breadcrumbs: [service, { label: "의료", href: "/service/medical" }, { label: "환자를 위한" }] },
  serviceSchool: { eyebrow: "PRACTICE", title: "학교폭력", breadcrumbs: [service, { label: "학교폭력" }] },
  serviceCriminal: { eyebrow: "PRACTICE", title: "형사", breadcrumbs: [service, { label: "형사" }] },
  serviceCivil: { eyebrow: "PRACTICE", title: "민사", breadcrumbs: [service, { label: "민사" }] },
  serviceFamily: { eyebrow: "PRACTICE", title: "가사", breadcrumbs: [service, { label: "가사" }] },
  serviceLabor: { eyebrow: "PRACTICE", title: "노무", breadcrumbs: [service, { label: "노무" }] },
  case: { eyebrow: "CASES", title: "업무사례", breadcrumbs: [{ label: "업무사례" }] },
  column: { eyebrow: "INSIGHTS", title: "한결칼럼", breadcrumbs: [{ label: "한결칼럼" }] },
  contactDirections: { eyebrow: "CONTACT", title: "오시는 길", breadcrumbs: [contact, { label: "오시는 길" }] },
  contactBook: { eyebrow: "CONSULTATION", title: "상담예약", breadcrumbs: [contact, { label: "상담예약" }] },
};
