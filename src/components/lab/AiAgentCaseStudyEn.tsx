import type { ReactNode } from "react";

const ASSETS = {
  hero: "/images/lab/ai-agent/hero.png",
  equation: "/images/lab/ai-agent/preview-equation.png",
  modules: "/images/lab/ai-agent/preview-modules.png",
} as const;

const JOURNEY = [
  "Knowledge Support",
  "Business Decision",
  "AI Decision Reflection",
  "Round Reflection",
  "Continuous Business Optimization",
  "Final Business Analysis Report",
] as const;

const INTERACTION_ROWS = [
  {
    dimension: "Presence",
    approach: "Collapsible side panel + key-moment popups",
    description:
      "Low presence during daily operations; strong intervention at critical decisions",
  },
  {
    dimension: "Trigger Mode",
    approach: "Proactive trigger + user-invoked dual mode",
    description:
      "AI can intervene automatically at business nodes, or be summoned by players",
  },
  {
    dimension: "Entry Points",
    approach: 'Side icon / "Ask AI" button near decisions / AI popup',
    description:
      'Multiple entry points lower usage cost, making AI an "always-available thinking layer"',
  },
  {
    dimension: "Interaction Rhythm",
    approach: "In-context learning loop",
    description:
      'AI runs through the entire "decision-feedback-review" process, not just post-hoc Q&A',
  },
  {
    dimension: "Free Chat",
    approach: "Non-core capability (limited scope)",
    description:
      "Avoids deviating from business learning goals; prioritizes decision and reflection support",
    warn: true,
  },
] as const;

const CAPABILITIES = [
  {
    title: "Knowledge",
    items: ["Concept Explanation", "Knowledge Q&A", "Operation Guidance"],
  },
  {
    title: "Reflection",
    items: ["Decision Questioning", "Decision Recording", "Thinking Guidance"],
  },
  {
    title: "Assessment",
    items: ["Stage Review", "Business Diagnosis", "Final Business Analysis"],
  },
] as const;

const CONTEXT_BULLETS = [
  "Knowledge Support",
  "Decision Guidance",
  "Reflection Prompting",
  "Performance Review",
] as const;

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8 flex w-full flex-col gap-3">
      <p className="text-sm font-bold uppercase tracking-wide text-[#8e8e93]">
        {eyebrow}
      </p>
      <h2 className="text-[28px] font-extrabold leading-[1.2] text-[#1a1a1a]">
        {title}
      </h2>
    </div>
  );
}

function SectionDivider() {
  return <div className="h-20 w-full shrink-0 md:h-40" aria-hidden />;
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-[120px]">
      {children}
    </div>
  );
}

function FlowArrow({ direction = "down" }: { direction?: "down" | "right" }) {
  if (direction === "right") {
    return (
      <div
        className="flex h-10 w-8 shrink-0 items-center justify-center text-[#b0b0b0] md:w-12"
        aria-hidden
      >
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
          <path
            d="M0 6h20M16 1l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="flex h-9 w-10 shrink-0 items-center justify-center text-[#b0b0b0]"
      aria-hidden
    >
      <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
        <path
          d="M6 0v20M1 16l5 5 5-5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Pill({
  children,
  sub,
  className = "",
}: {
  children: ReactNode;
  sub?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-full border-[1.5px] border-[#ccc] bg-white px-8 py-4 text-center ${className}`}
    >
      <span className="text-base font-medium text-[#1f1f1f] md:text-lg">
        {children}
      </span>
      {sub ? (
        <span className="mt-0.5 text-xs font-normal text-[#808080]">{sub}</span>
      ) : null}
    </div>
  );
}

function HotelDashboardMock() {
  return (
    <div className="flex w-full max-w-[760px] items-stretch overflow-hidden rounded-lg border border-[#e0e0e0] bg-white shadow-sm">
      <div className="hidden w-11 shrink-0 bg-[#f5f5f5] sm:block" aria-hidden />
      <div className="flex min-w-0 flex-1 flex-col gap-3 border-r border-[#e0e0e0] p-4">
        <p className="text-sm font-semibold text-[#1f1f1f]">Business Data</p>
        <p className="text-[10px] text-[#808080]">Q4 2024 · Revenue vs ADR</p>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-medium text-[#808080]">Occ.</span>
          <div className="h-2 w-[120px] overflow-hidden rounded bg-[#e0e0e0] sm:w-[180px]">
            <div className="h-full w-2/3 rounded bg-[#333]" />
          </div>
          <span className="text-[10px] text-[#808080]">ADR</span>
        </div>
        <div className="relative h-[160px] rounded bg-[#f5f5f5] sm:h-[200px]">
          <svg
            className="absolute inset-x-6 inset-y-4 h-[calc(100%-2rem)] w-[calc(100%-3rem)]"
            viewBox="0 0 260 115"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 70 C40 90, 60 95, 80 75 C110 40, 130 20, 160 30 C190 40, 210 35, 260 50"
              stroke="#999"
              strokeWidth="1.5"
            />
            <path
              d="M0 85 C50 80, 90 70, 130 55 C170 40, 210 50, 260 60"
              stroke="#666"
              strokeWidth="1.5"
            />
            <circle cx="80" cy="75" r="3" fill="#333" />
            <circle cx="130" cy="30" r="3" fill="#333" />
            <circle cx="160" cy="30" r="3" fill="#333" />
            <circle cx="210" cy="35" r="3" fill="#333" />
            <circle cx="250" cy="48" r="3" fill="#333" />
          </svg>
          <div className="absolute top-6 left-[32%] rounded border border-[#d9d9d9] bg-[#f2f2ed] px-1.5 py-0.5 text-[9px] font-medium text-[#4d4d4d]">
            $850/night
          </div>
        </div>
      </div>
      <div className="hidden w-[200px] shrink-0 flex-col gap-3 p-4 md:flex">
        <p className="text-sm font-semibold text-[#1f1f1f]">Room Management</p>
        <div className="flex gap-1.5">
          {["1", "22", "23", "+"].map((label, i) => (
            <div
              key={label}
              className={`flex h-[26px] w-[30px] items-center justify-center rounded-md border border-[#d9d9d9] text-[11px] font-medium ${
                i === 0 ? "bg-[#262626] text-white" : "bg-[#f5f5f5] text-[#666]"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          {["Front Desk", "Guest Rooms", "Hotel Lobby", "Amenities"].map(
            (label) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-lg border border-[#e6e6e6] bg-[#f7f7f7] px-1.5 pb-2 pt-2.5"
              >
                <div className="h-9 w-[52px] rounded bg-[#ebebeb]" />
                <p className="text-[9px] font-medium text-[#666]">{label}</p>
              </div>
            ),
          )}
        </div>
      </div>
      <div className="flex w-11 shrink-0 items-center justify-center bg-[#262626]">
        <span className="rotate-90 whitespace-nowrap text-[11px] font-medium text-white">
          AI Panel
        </span>
      </div>
    </div>
  );
}

export function AiAgentCaseStudyEn() {
  return (
    <div className="bg-white text-[#1a1a1a]">
      <Shell>
        <header className="flex flex-col gap-6 pb-10 pt-16 md:pt-20">
          <p className="text-sm font-bold uppercase tracking-wide text-[#8e8e93]">
            Project Case Study · 2025
          </p>
          <h1 className="max-w-[18ch] text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl lg:text-[56px]">
            AI Agent in Business Simulation Games
          </h1>
        </header>
      </Shell>

      <Shell>
        <section aria-labelledby="context-heading">
          <SectionHeader eyebrow="01 / CONTEXT" title="Project Background" />
          <div className="flex w-full justify-center py-6 md:py-10">
            <img data-case-image-state="pending"
              src={ASSETS.hero}
              alt="Isometric hotel management simulation with business analytics dashboards"
              className="h-auto w-full max-w-[1113px] object-contain"
            />
          </div>
          <div className="flex max-w-[820px] flex-col gap-5 text-base leading-[1.6] text-[#545454]">
            <p>
              This project is an AI Learning Agent design proposal (pre-research
              phase) for a hotel management business simulation game, aimed at
              providing continuous business learning support to players during
              the simulated operations.
            </p>
            <p>
              Traditional business simulation courses typically rely on
              instructors delivering centralized lectures in class, but during
              actual operations, students often lack real-time feedback and
              personalized guidance, causing a disconnect between learning and
              practice.
            </p>
            <p>
              In this context, this project attempts to introduce an AI Agent
              into the simulated business scenario, enabling AI to continuously
              serve as:
            </p>
            <ul className="flex flex-col gap-3 pl-4 font-semibold text-[#1a1a1a]">
              {CONTEXT_BULLETS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-normal">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Thus building an immersive business training system where players
              can &quot;operate, learn, and reflect&quot; simultaneously.
            </p>
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section aria-labelledby="preview-heading">
          <SectionHeader
            eyebrow="02 / CONTENT PREVIEW"
            title="Business Teaching Content Preview"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex items-center justify-center rounded-lg border border-[#eaeaed] p-6">
              <img data-case-image-state="pending"
                src={ASSETS.equation}
                alt="Accounting equation teaching visual: Assets equals Liabilities plus Owner's Equity"
                className="h-auto w-full object-contain"
              />
            </div>
            <div className="flex items-center justify-center rounded-lg border border-[#eaeaed] p-6">
              <img data-case-image-state="pending"
                src={ASSETS.modules}
                alt="Business teaching modules including strategy, finance, and operations"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section aria-labelledby="role-heading">
          <SectionHeader eyebrow="03 / ROLE" title="My Responsibilities" />
          <div className="flex w-full flex-col gap-5 rounded-xl p-6 md:p-8">
            <p className="text-lg font-bold text-[#1a1a1a]">
              Responsible for the overall product design proposal (pre-research
              phase), including:
            </p>
            <ul className="flex flex-col gap-3 pl-2 text-base text-[#545454]">
              <li className="flex gap-3">
                <span className="text-[#8e8e93]">•</span>
                <span>
                  Integration of business knowledge teaching with hotel
                  management game flow
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#8e8e93]">•</span>
                <span>AI Agent functional positioning and interaction design</span>
              </li>
            </ul>
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section aria-labelledby="journey-heading">
          <SectionHeader eyebrow="04 / USER MAP" title="AI Learning Journey" />
          <div className="flex flex-col items-center justify-center overflow-x-auto py-10">
            {JOURNEY.map((step, index) => (
              <div key={step} className="flex flex-col items-center">
                <Pill>{step}</Pill>
                {index < JOURNEY.length - 1 ? <FlowArrow /> : null}
              </div>
            ))}
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section
          aria-labelledby="interaction-heading"
          className="flex flex-col gap-10"
        >
          <div>
            <SectionHeader
              eyebrow="05 / UX INTERACTION"
              title="Interaction Design"
            />
            <p className="mb-8 max-w-[820px] text-base leading-[1.6] text-[#545454]">
              The AI Agent in this product is not a traditional chat interface,
              but exists as a mentor embedded within the management system.
            </p>

            <div className="w-full overflow-x-auto rounded-lg border border-[#eaeaed]">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#eaeaed] bg-[#f5f5f7]">
                    <th className="w-[180px] p-4 font-bold text-[#1a1a1a]">
                      Dimension
                    </th>
                    <th className="w-[360px] p-4 font-bold text-[#1a1a1a]">
                      Design Approach
                    </th>
                    <th className="p-4 font-bold text-[#1a1a1a]">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {INTERACTION_ROWS.map((row, index) => (
                    <tr
                      key={row.dimension}
                      className={`border-b border-[#eaeaed] last:border-b-0 ${
                        index % 2 === 1 ? "bg-[#f9f9f9]" : "bg-white"
                      }`}
                    >
                      <td className="p-4 font-semibold text-[#1a1a1a]">
                        {row.dimension}
                      </td>
                      <td className="p-4 font-semibold text-[#1a1a1a]">
                        {"warn" in row && row.warn ? (
                          <span>
                            <span aria-hidden>⚠️ </span>
                            {row.approach}
                          </span>
                        ) : (
                          row.approach
                        )}
                      </td>
                      <td className="p-4 font-normal text-[#545454]">
                        {row.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 overflow-x-auto rounded-xl px-4 py-10 md:px-10">
            <p className="text-xl font-semibold text-[#1f1f1f]">
              Game Main Interface (Hotel)
            </p>
            <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-6">
              <HotelDashboardMock />
              <div className="flex items-center gap-3 text-sm font-medium text-[#4d4d4d]">
                <span className="hidden h-px w-10 bg-[#d9d9d9] lg:block" />
                <span className="text-center leading-normal">
                  Collapsible
                  <br />
                  Side Panel
                </span>
              </div>
            </div>
            <FlowArrow />
            <p className="text-xl font-medium text-[#404040]">critical moment</p>
            <FlowArrow />
            <div className="w-full max-w-[560px] rounded-xl border border-[#d9d9d9] bg-white px-8 py-8">
              <p className="text-sm font-medium text-[#808080]">AI Popup</p>
              <p className="mt-3 text-[22px] font-bold text-[#1f1f1f]">
                Critical Decision Intervention
              </p>
              <p className="mt-3 text-[15px] text-[#666]">
                Current room strategy needs adjustment
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 overflow-x-auto rounded-xl px-4 py-10">
            <p className="text-base font-medium text-[#666]">
              AI Decision-Feedback Loop
            </p>
            <div className="flex flex-wrap items-center justify-center gap-y-3">
              <Pill className="!px-8 !py-4 !text-base">Decision</Pill>
              <FlowArrow direction="right" />
              <Pill className="!px-8 !py-4 !text-base" sub="questioning">
                AI Feedback
              </Pill>
              <FlowArrow direction="right" />
              <Pill className="!px-8 !py-4 !text-base">Reflection</Pill>
              <FlowArrow direction="right" />
              <Pill className="!px-8 !py-4 !text-base">Next Decision</Pill>
            </div>
            <p className="text-[13px] text-[#808080]">
              ↺ Continuous loop throughout gameplay
            </p>
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section
          aria-labelledby="system-heading"
          className="flex flex-col gap-10"
        >
          <SectionHeader
            eyebrow="06 / SYSTEM ARCHITECTURE"
            title="AI System Design"
          />

          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold text-[#1a1a1a]">
              AI Agent Capability Architecture
            </h3>
            <div className="flex flex-col items-center gap-2 overflow-x-auto px-2 pb-8 pt-4 md:px-10">
              <div
                className="mb-2 hidden h-12 w-full max-w-[900px] md:block"
                aria-hidden
              >
                <svg
                  viewBox="0 0 900 48"
                  className="h-full w-full text-[#d0d0d0]"
                  fill="none"
                >
                  <path
                    d="M450 0v16M150 16h600M150 16v16M450 16v16M750 16v16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="flex w-full flex-col items-stretch justify-center gap-6 md:flex-row">
                {CAPABILITIES.map((card) => (
                  <div
                    key={card.title}
                    className="flex w-full flex-col items-center rounded-2xl border-[1.5px] border-[#d9d9d9] bg-white px-6 py-7 md:w-[280px]"
                  >
                    <p className="text-[22px] font-bold text-[#1f1f1f]">
                      {card.title}
                    </p>
                    <div className="my-4 h-px w-[200px] bg-[#e5e5e5]" />
                    <ul className="flex flex-col items-start gap-2">
                      {card.items.map((item) => (
                        <li
                          key={item}
                          className="py-1 text-[15px] text-[#4d4d4d]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 pt-4">
            <h3 className="text-lg font-bold text-[#1a1a1a]">AI Workflow</h3>
            <div className="overflow-x-auto rounded-xl bg-[#f9f9f8] px-4 py-10 md:px-8">
              <div className="flex min-w-[720px] items-center justify-center gap-0">
                <Pill className="!rounded-full !px-6 !py-3.5" sub="Player Actions">
                  <span className="text-sm">Game Events</span>
                </Pill>
                <FlowArrow direction="right" />
                <Pill className="!rounded-full !px-6 !py-3.5">
                  <span className="text-sm">AI Workflow</span>
                </Pill>
                <FlowArrow direction="right" />
                <div className="flex flex-col items-center gap-2 rounded-xl border border-[#e0e0e0] bg-[#f5f5f5] px-4 py-3">
                  {["Game Data", "RAG Knowledge Base", "Decision Log"].map(
                    (label) => (
                      <div
                        key={label}
                        className="rounded-full border border-[#d1d1d1] bg-white px-5 py-2 text-[13px] font-medium text-[#1f1f1f]"
                      >
                        {label}
                      </div>
                    ),
                  )}
                </div>
                <FlowArrow direction="right" />
                <Pill className="!rounded-full !px-6 !py-3.5">
                  <span className="text-sm">LLM</span>
                </Pill>
                <FlowArrow direction="right" />
                <Pill
                  className="!rounded-full !px-6 !py-3.5"
                  sub="Explain / Question / Review / Analyze"
                >
                  <span className="text-sm">AI Output</span>
                </Pill>
              </div>
            </div>
          </div>
        </section>
      </Shell>

      <SectionDivider />

      <Shell>
        <section
          aria-labelledby="highlights-heading"
          className="flex flex-col gap-8 pb-24"
        >
          <SectionHeader
            eyebrow="07 / HIGHLIGHTS"
            title="Core Design Highlights"
          />
          <div className="flex flex-col gap-8">
            <article className="flex flex-col gap-4 rounded-xl border border-[#eaeaed] p-6 md:p-8">
              <h3 className="text-xl font-extrabold text-[#1a1a1a]">
                ① AI as a Full-Journey Learning Companion
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#545454]">
                Unlike traditional chatbots, AI doesn&apos;t just respond to
                questions — it proactively intervenes throughout the entire
                business operation, including knowledge explanation, decision
                questioning, stage review, and final analysis. This achieves a
                complete &quot;learn-practice-reflect&quot; pedagogical loop.
              </p>
            </article>

            <article className="flex flex-col gap-4 rounded-xl border border-[#eaeaed] p-6 md:p-8">
              <h3 className="text-xl font-extrabold text-[#1a1a1a]">
                ② Trackable Decision Process (Decision Log)
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#545454]">
                AI proactively questions players at critical business nodes: Why
                raise the room price? Why reduce the marketing budget? Player
                responses are continuously recorded as important evidence for
                subsequent stage reviews and final business analysis, enabling AI
                to analyze not just &quot;what was done&quot; but also &quot;why
                it was done.&quot;
              </p>
            </article>

            <article className="flex flex-col gap-4 rounded-xl border border-[#eaeaed] p-6 md:p-8">
              <h3 className="text-xl font-extrabold text-[#1a1a1a]">
                ③ Integration of Teaching Knowledge and Business Data
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#545454]">
                The system adopts a Workflow + RAG + LLM architecture:
              </p>
              <ul className="flex flex-col gap-3 pl-4 text-[15px] text-[#545454]">
                <li className="flex gap-2">
                  <span className="text-[#8e8e93]">•</span>
                  <span>
                    <strong className="font-bold text-[#1a1a1a]">RAG: </strong>
                    Course knowledge, business theory, operational rules
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#8e8e93]">•</span>
                  <span>
                    <strong className="font-bold text-[#1a1a1a]">
                      Workflow:{" "}
                    </strong>
                    Manages AI invocation flow
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#8e8e93]">•</span>
                  <span>
                    <strong className="font-bold text-[#1a1a1a]">LLM: </strong>
                    Generates personalized analysis based on business data
                  </span>
                </li>
              </ul>
              <p className="text-[15px] leading-[1.6] text-[#545454]">
                Compared to fixed scripts, this enables dynamically generating
                more targeted teaching feedback based on player performance.
              </p>
            </article>
          </div>
        </section>
      </Shell>
    </div>
  );
}
