import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Section0 from "@/components/linktext/overview/Section0";
import Section1 from "@/components/linktext/overview/Section1";
import Section2 from "@/components/linktext/overview/Section2";
import Section3 from "@/components/linktext/overview/Section3";
import Section4 from "@/components/linktext/overview/Section4";
import Section5 from "@/components/linktext/overview/Section5";
import Section6 from "@/components/linktext/overview/Section6";
import { ScaledStage } from "@/components/linktext/ScaledStage";
import { ProjectFooter } from "@/components/layout/ProjectFooter";
import { CaseStudyToc } from "@/components/linktext/CaseStudyToc";
import { linktextOverviewToc } from "@/data/linktext-toc";
import "@/styles/linktext-overview.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export const metadata: Metadata = { title: "LinkText — AI-Powered Language Learning & Reading System" };

export default function LinktextPage() {
  return <article className={`${inter.className} linktext-overview`}><main className="mx-auto max-w-[1440px]">
    <Section0 /><Section1 /><Section2 /><Section3 />
    <div className="linktext-workflow"><ScaledStage width={1440} height={1034}><Section4 /></ScaledStage></div>
    <Section5 /><Section6 />
  </main><CaseStudyToc items={linktextOverviewToc} /><ProjectFooter /></article>;
}
