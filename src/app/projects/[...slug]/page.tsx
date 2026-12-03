import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectFooter } from "@/components/layout/ProjectFooter";
import { NotionContent } from "@/components/notion/NotionContent";
import { NotionContentSkeleton } from "@/components/notion/NotionContentSkeleton";
import { NotionContainer } from "@/components/notion/NotionContainer";
import { parseLocale, LOCALE_COOKIE } from "@/lib/locale";
import {
  getNotionProjectPaths,
  getProjectByPath,
  getProjectPageId,
  getProjectSummary,
  getProjectTitle,
} from "@/lib/projects";

/** Locale comes from cookie — always render per-request. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

interface ProjectPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getNotionProjectPaths().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectByPath(slug);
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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectByPath(slug);

  if (!project) notFound();

  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const pageId = getProjectPageId(project, locale);
  const title = getProjectTitle(project, locale);

  if (slug.length === 1 && slug[0] === "linktext") {
    const en = locale === "en";
    return (
      <article>
        <main className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16 xl:px-20">
          <header className="mb-14">
            <h1 className="text-5xl font-bold tracking-[-0.04em] text-[#0b132b]">LinkText</h1>
            <p className="mt-3 text-2xl font-semibold leading-tight text-[#0b132b] sm:text-4xl">AI-Powered Language Learning &amp; Reading System</p>
          </header>
          <section aria-labelledby="linktext-overview">
            <h2 id="linktext-overview" className="mb-5 text-3xl font-bold tracking-tight text-[#141414]">1. Overview</h2>
            <p className="max-w-4xl text-lg leading-8 text-[#4a4a48] sm:text-xl">
              {en ? "LinkText is an AI-powered reading and learning system. It combines two learning experiences that have traditionally been separated:" : "LinkText 是一个 AI 驱动的阅读与学习系统，将过去彼此分离的两种学习体验结合在一起："}
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-8">
              <section className="rounded-lg border border-[#cacac8] p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-8 text-[#0b132b]">{en ? "The flexibility of conversational AI" : "对话式 AI 的灵活性"}</h3>
                <p className="mt-3 text-base leading-[1.65] text-[#4a4a48]">{en ? "Choose any reading materials, and ask questions anytime." : "自由选择阅读材料，并随时提出问题。"}</p>
              </section>
              <section className="rounded-lg border border-[#cacac8] p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-8 text-[#0b132b]">{en ? "The knowledge retention of learning tools" : "学习工具的知识留存能力"}</h3>
                <p className="mt-3 text-base leading-[1.65] text-[#4a4a48]">{en ? "Questions do not disappear in chat history, but are restored and restructured for practice and review." : "问题不再消失在聊天记录中，而会被整理、重构，用于练习与复习。"}</p>
              </section>
            </div>
            <p className="mt-8 rounded-lg bg-[#f7f7f5] p-6 text-lg leading-8 text-[#141414] sm:p-8 sm:text-xl">
              {en ? "Learning outcomes are not trapped in conversations. They are continuously accumulated, structured, and organized into a personal knowledge system." : "学习成果不再局限于对话之中，而是持续积累、结构化整理，最终沉淀为个人知识系统。"}
            </p>
          </section>
        </main>
        <ProjectFooter />
      </article>
    );
  }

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
