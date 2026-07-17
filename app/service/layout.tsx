import type { ReactNode } from "react";
import { ServiceNavigation } from "@/components/layout/service-navigation";
export default function ServiceLayout({ children }: { children: ReactNode }) { return <>{children}<ServiceNavigation /></>; }
