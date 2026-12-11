import Image from "next/image";
import { SectionTitle } from "./SectionTitle";

const FAQ_CONTENTS = [
  {
    question: "無料で使えますか？",
    answer: "現在、すべての機能を無料でご利用いただけます（AI要約は月20回まで）。将来、有料のプランを設ける場合は、事前にお知らせします。"
  },
  {
    question: "AI要約は診断ですか？",
    answer: "いいえ。記録した内容をまとめたもので、医療アドバイスや診断ではありません。体調の異変は医療機関にご相談ください。"
  },
  {
    question: "記録した内容はどう扱われますか？",
    answer: "記録はご本人のアカウントでのみ表示されます。AI要約に送るのは健康記録だけで、AIの学習には使われません。"
  },
  {
    question: "スマホでも使えますか？",
    answer: "はい。スマホ・パソコンのブラウザで使え、インストールは不要です。"
  },
  {
    question: "登録せずに試せますか？",
    answer: "「ゲストとしてログイン」から、サンプルの記録入りで試せます。"
  },
  {
    question: "退会するとデータはどうなりますか？",
    answer: "記録やAI要約を含むすべてのデータが削除されます。"
  }
]

export default function Faq() {
  return (
    <section id="faq" className="pt-25 md:pt-30 isolate relative 
      before:absolute before:-z-10 before:top-36 md:before:top-20 before:-left-20 md:before:left-10
      before:w-60 md:before:w-103 before:h-50 md:before:h-86 before:bg-[url('/images/top/shape07.webp')] before:bg-contain before:bg-no-repeat
      after:absolute after:-z-10 after:top-130 md:after:top-200 after:-right-20 md:after:right-0
      after:w-80 md:after:w-100 after:h-100 md:after:h-120 after:bg-[url('/images/top/shape08.webp')] after:bg-contain after:bg-no-repeat">
      <SectionTitle en="FAQ">よくあるご質問</SectionTitle>

      <ul className="max-w-270 mx-auto px-5 flex flex-col gap-5">
        {FAQ_CONTENTS.map((item, index) => (
          <li key={item.question}>
            <details
              open={index === 0}
              className="group bg-white rounded-[1.25rem] shadow-lp-card drop-shadow-[0_0.2rem_1rem_rgba(91,182,127,0.18)]
                [interpolate-size:allow-keywords]
                [&::details-content]:h-0 [&::details-content]:overflow-hidden
                open:[&::details-content]:h-auto
                motion-safe:[&::details-content]:transition-[height,content-visibility]
                motion-safe:[&::details-content]:transition-discrete
                motion-safe:[&::details-content]:duration-300"
            >
              <summary className="flex items-center gap-5 md:gap-7 px-3 py-6 md:p-7.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                {/* Q のアイコン */}
                <Image src="/images/top/faq_q.png" width={160} height={160} alt="" className="w-8 md:w-20 h-auto ml-1.5 md:ml-1" /> 
                <span className="flex-1 text-xl md:text-2xl font-bold">{item.question}</span>
                {/* ＋／− のアイコン */}
                <span
                  aria-hidden="true"
                  className="relative shrink-0 w-5 md:w-7.5 h-5 md:h-7.5
                    before:absolute before:top-1/2 before:left-0 before:w-full before:h-0.5 md:before:h-1 before:-translate-y-1/2 before:rounded-full before:bg-(--color-primary)
                    after:absolute after:left-1/2 after:top-0 after:w-0.5 md:after:w-1 after:h-full after:-translate-x-1/2 after:rounded-full after:bg-(--color-primary) after:duration-300
                    group-open:after:rotate-90"
                />
              </summary>
              <div className="flex gap-4 md:gap-5 pl-3 md:pl-6 pr-6 md:pr-19 pb-6">
                <Image src="/images/top/faq_a.png" width={200} height={200} alt="" className="w-11 md:w-25 h-11 md:h-auto" /> 
                <p className="text-15 md:text-xl font-medium text-justify leading-[1.8] pt-1 md:pt-2.5">{item.answer}</p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}