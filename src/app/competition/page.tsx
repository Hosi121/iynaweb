import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competition | IYNA Japan",
  description:
    "Neuroinnovation Research Ideathon (NRI) 2026 は、中高生が神経科学に関する未解決の課題に独自の解決アプローチを提案するアイデアソンです。",
};

export default function CompetitionPage() {
  return (
    <main className="container mx-auto space-y-8 px-6 py-12 sm:space-y-12">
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
        className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#e4d9d9] bg-[#f8f6f2] text-[#18202e]"
      >
        <div className="h-1.5 bg-gradient-to-r from-[#87123e] via-[#a91d50] to-[#d69bb0]" />
        <div className="space-y-7 p-6 sm:p-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-[#a91d50] sm:text-sm">
              NEUROINNOVATION RESEARCH IDEATHON 2026
            </p>
            <h1 id="nri-2026-heading" className="text-2xl font-bold leading-tight sm:text-4xl">
              第2回 NRI（2026年度）<br className="sm:hidden" />開催のお知らせ
            </h1>
            <p className="text-lg font-semibold leading-relaxed text-[#a91d50] sm:text-xl">
              神経科学の未解決課題に、あなたのアイデアを。
            </p>
            <p className="leading-relaxed text-[#4b5058]">
              IYNA Japan は、第2回 Neuroinnovation Research Ideathon (NRI)
              を開催いたします。NRI は、中高生が神経科学に関する未解決の課題に対し、
              独自の解決アプローチを提案するアイデアソンです。
            </p>
          </div>

          <section aria-labelledby="nri-schedule-heading" className="space-y-4 border-t border-[#e4d9d9] pt-6">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#a91d50]">SCHEDULE</p>
              <h2 id="nri-schedule-heading" className="mt-1 text-xl font-bold">開催日程</h2>
            </div>
            <ol className="grid gap-3 sm:grid-cols-3">
              <li className="rounded-lg border border-[#e4d9d9] bg-white p-4 sm:p-5">
                <p className="text-xs font-semibold text-[#a91d50]">01 / 応募受付</p>
                <p className="mt-3 text-sm font-semibold leading-relaxed">
                  <time dateTime="2026-12-15">2026年12月15日（火）</time>
                  <br />〜 <time dateTime="2027-02-14">2027年2月14日（日）</time>
                </p>
              </li>
              <li className="rounded-lg border border-[#e4d9d9] bg-white p-4 sm:p-5">
                <p className="text-xs font-semibold text-[#a91d50]">02 / 決勝進出発表</p>
                <p className="mt-3 text-lg font-bold">2027年2月下旬</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5058]">決勝進出6チーム発表</p>
              </li>
              <li className="rounded-lg bg-[#18202e] p-4 text-white sm:p-5">
                <p className="text-xs font-semibold text-[#f5b7cf]">03 / 最終オフライン審査</p>
                <p className="mt-3 text-lg font-bold">
                  <time dateTime="2027-03-24">2027年3月24日（水）</time>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#e5e7eb]">
                  順天堂大学 本郷・お茶の水キャンパス（予定）
                </p>
              </li>
            </ol>
          </section>

          <div className="space-y-4 border-t border-[#e4d9d9] pt-6">
            <p className="text-sm leading-relaxed text-[#4b5058]">
              大会の詳細や応募については、NRI 公式サイトおよび募集要項をご確認ください。
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://nri.iyna-japan.com/"
                className="inline-flex min-h-12 items-center justify-center gap-6 rounded-md bg-[#a91d50] px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-[#87123e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a91d50]"
              >
                NRI 公式サイトへ
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="https://nri.iyna-japan.com/nri2026_competition_guide.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-[#a91d50] bg-white px-6 py-3 text-center font-semibold text-[#a91d50] transition-colors hover:bg-[#fce7f3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a91d50]"
              >
                募集要項（PDF）
                <span aria-hidden="true">↗</span>
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
