import type { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About — KAMITO 紙と、",
  description:
    "KAMITOのブランドストーリー。触感・記憶・余白を大切に、羽車と共に特殊名刺を届ける。",
};

export default function AboutPage() {
  return <AboutClient />;
}
