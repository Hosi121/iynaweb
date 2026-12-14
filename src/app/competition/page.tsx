import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competition | IYNA Japan",
  description:
    "Neuroinnovation Research Ideathon (NRI) 2026 は、中高生が神経科学に関する未解決の課題に独自の解決アプローチを提案するアイデアソンです。",
};

export default function CompetitionPage() {
  return (
    <main className="container mx-auto space-y-12 px-6 py-12">
      <div className="hero-placeholder flex justify-center">
        <Image
          src="/competition/images/title.png"
          alt="NRI タイトルビジュアル"
          width={657}
          height={215}
          priority
          sizes="(min-width: 1024px) 657px, calc(100vw - 48px)"
          className="h-auto"
        />
      </div>

      <section
        aria-labelledby="nri-2026-heading"
        className="mx-auto max-w-3xl space-y-6 rounded-xl border bg-card p-6 text-card-foreground sm:p-10"
      >
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-wider text-muted-foreground">
            NEUROINNOVATION RESEARCH IDEATHON 2026
          </p>
          <h1 id="nri-2026-heading" className="text-2xl font-bold sm:text-3xl">
            第2回 NRI（2026年度）開催のお知らせ
          </h1>
          <p className="leading-relaxed">
            IYNA Japan は、第2回 Neuroinnovation Research Ideathon (NRI)
            を開催いたします。NRI は、中高生が神経科学に関する未解決の課題に対し、
            独自の解決アプローチを提案するアイデアソンです。
          </p>
          <p className="leading-relaxed">
            大会の詳細や応募については、NRI 公式サイトおよび募集要項をご確認ください。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="https://nri.iyna-japan.com/"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 py-3 text-center font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            NRI 公式サイトへ
            <span aria-hidden="true" className="ml-2">→</span>
          </a>
          <a
            href="https://nri.iyna-japan.com/nri2026_competition_guide.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-input px-6 py-3 text-center font-semibold transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            募集要項（PDF）
            <span className="sr-only">（新しいタブで開きます）</span>
          </a>
        </div>
      </section>
    </main>
  );
}
