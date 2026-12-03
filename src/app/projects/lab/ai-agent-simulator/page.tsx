import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { AiAgentCaseStudyEn } from "@/components/lab/AiAgentCaseStudyEn";
import { ProjectFooter } from "@/components/layout/ProjectFooter";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { NotionContainer } from "@/components/notion/NotionContainer";
import { NotionContent } from "@/components/notion/NotionContent";
import { NotionContentSkeleton } from "@/components/notion/NotionContentSkeleton";
import { LOCALE_COOKIE, parseLocale } from "@/lib/locale";
import {
  getProjectByPath,
  getProjectPageId,
  getProjectSummary,
  getProjectTitle,
} from "@/lib/projects";

const path = ["lab", "ai-agent-simulator"];

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const project = getProjectByPath(path);
  if (!project) return {};

  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const title = getProjectTitle(project, locale);
  const description = getProjectSummary(project, locale);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function AiAgentSimulatorPage() {
  const project = getProjectByPath(path);
  if (!project) notFound();

  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);

  if (locale === "en") {
    return (
      <article className="bg-white">
        <AiAgentCaseStudyEn />
        <ProjectFooter />
      </article>
    );
  }

  const pageId = getProjectPageId(project, locale);
  const title = getProjectTitle(project, locale);

  return (
    <article>
      <ProjectHero title={title} />
      <Suspense
        key={`${locale}-${pageId}`}
        fallback={
          <NotionContainer>
            <NotionContentSkeleton />
          </NotionContainer>
        }
      >
        <NotionContent key={`${locale}-${pageId}`} pageId={pageId} />
      </Suspense>
      <ProjectFooter />
    </article>
  );
}
