import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Competition | IYNA Japan",
  description:
    "Neuroinnovation Research Ideathon (NRI) 2026 は、中高生が神経科学に関する未解決の課題に独自の解決アプローチを提案するアイデアソンです。",
};

export default function CompetitionPage() {
  return (
    <main>
      <section className="border-b border-gray-100 px-6 py-8 sm:py-10">
        <div className="container mx-auto grid items-center gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
          <FadeIn className="min-w-0">
            <p className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500">
              Competition
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              大会
            </h1>
            <p className="mt-3 text-base leading-relaxed text-gray-500 sm:text-lg">
              Neuroinnovation Research Ideathon (NRI)
            </p>
          </FadeIn>
          <FadeIn delayMs={100} className="flex min-w-0 items-center justify-center md:justify-end">
            <Image
              src="/competition/images/title.png"
              alt="NRI タイトルビジュアル"
              width={657}
              height={215}
              priority
              sizes="(min-width: 1024px) 530px, (min-width: 768px) 52vw, calc(100vw - 48px)"
              className="h-auto w-full max-w-[560px]"
            />
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="nri-2026-heading" className="px-6 pt-6 pb-6 sm:pt-8 sm:pb-8">
        <div className="container mx-auto">
          <FadeIn delayMs={100} className="max-w-3xl space-y-4">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-pink-600">
              NRI 2026
            </p>
            <h2 id="nri-2026-heading" className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              第2回 NRI（2026年度）開催のお知らせ
            </h2>
            <p className="text-lg font-medium text-pink-600">
              神経科学の未解決課題に、あなたのアイデアを。
            </p>
            <p className="leading-relaxed text-gray-500">
              IYNA Japan は、第2回 Neuroinnovation Research Ideathon (NRI)
              を開催いたします。NRI は、中高生が神経科学に関する未解決の課題に対し、
              独自の解決アプローチを提案するアイデアソンです。
            </p>
          </FadeIn>

          <FadeIn delayMs={200} className="mt-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href="https://nri.iyna-japan.com/"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gray-900 px-7 py-3 text-sm font-medium text-white outline-none transition-all duration-300 hover:bg-pink-600 focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 active:bg-pink-700"
              >
                NRI 公式サイトへ
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://nri.iyna-japan.com/nri2026_competition_guide.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gray-300 px-7 py-3 text-sm font-medium text-gray-700 outline-none transition-all duration-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2"
              >
                募集要項（PDF）
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              大会の詳細や応募については、NRI 公式サイトおよび募集要項をご確認ください。
            </p>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="nri-schedule-heading" className="border-t border-gray-100 bg-gray-50/50 px-6 pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="container mx-auto">
          <FadeIn>
            <p className="mb-4 font-mono text-[10px] tracking-[0.3em] uppercase text-gray-500">
              Schedule
            </p>
            <h2 id="nri-schedule-heading" className="mb-8 text-3xl font-bold text-gray-900">
              開催日程
            </h2>
          </FadeIn>
          <ol className="grid gap-6 md:grid-cols-3">
            <li>
              <FadeIn className="h-full" delayMs={60}>
                <div className="h-full space-y-3 rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-gray-200 hover:shadow-sm">
                  <span className="font-mono text-sm text-pink-600 tabular-nums">01</span>
                  <h3 className="text-lg font-bold text-gray-900">応募受付</h3>
                  <p className="font-semibold leading-relaxed text-gray-900">
                    <time dateTime="2026-12-15">2026年12月15日（火）</time>
                    <br />〜 <time dateTime="2027-02-14">2027年2月14日（日）</time>
                  </p>
                </div>
              </FadeIn>
            </li>
            <li>
              <FadeIn className="h-full" delayMs={120}>
                <div className="h-full space-y-3 rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-gray-200 hover:shadow-sm">
                  <span className="font-mono text-sm text-pink-600 tabular-nums">02</span>
                  <h3 className="text-lg font-bold text-gray-900">決勝進出発表</h3>
                  <p className="font-semibold text-gray-900">2027年2月下旬</p>
                  <p className="text-sm leading-relaxed text-gray-500">決勝進出6チーム発表</p>
                </div>
              </FadeIn>
            </li>
            <li>
              <FadeIn className="h-full" delayMs={180}>
                <div className="h-full space-y-3 rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:border-gray-200 hover:shadow-sm">
                  <span className="font-mono text-sm text-pink-600 tabular-nums">03</span>
                  <h3 className="text-lg font-bold text-gray-900">最終オフライン審査</h3>
                  <p className="font-semibold text-gray-900">
                    <time dateTime="2027-03-24">2027年3月24日（水）</time>
                  </p>
                  <p className="flex items-start gap-1.5 text-sm leading-relaxed text-gray-500">
                    <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                    順天堂大学 本郷・お茶の水キャンパス（予定）
                  </p>
                </div>
              </FadeIn>
            </li>
          </ol>
        </div>
      </section>
    </main>
  );
}
