export type NavigationItem = Readonly<{ label: string; href: string }>;

export type NavigationGroup = NavigationItem &
  Readonly<{ children?: readonly NavigationItem[] }>;

export const primaryNavigation: readonly NavigationGroup[] = [
  {
    label: "한결 소개",
    href: "/about/hello",
    children: [
      { label: "인사말", href: "/about/hello" },
      { label: "구성원 소개", href: "/about/team" },
      { label: "한결의 차별화", href: "/about/special" },
    ],
  },
  {
    label: "업무분야",
    href: "/service/medical",
    children: [
      { label: "의료", href: "/service/medical" },
      { label: "학교폭력", href: "/service/school" },
      { label: "형사", href: "/service/criminal" },
      { label: "민사", href: "/service/civil" },
      { label: "가사", href: "/service/family" },
      { label: "노무", href: "/service/labor" },
    ],
  },
  { label: "업무사례", href: "/case" },
  { label: "한결칼럼", href: "/column" },
  {
    label: "오시는 길",
    href: "/contact/directions",
    children: [
      { label: "오시는 길", href: "/contact/directions" },
      { label: "상담예약", href: "/contact/book" },
    ],
  },
] as const;

export const serviceNavigation = primaryNavigation[1].children ?? [];
