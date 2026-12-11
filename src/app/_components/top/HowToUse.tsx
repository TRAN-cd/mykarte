import Image from "next/image";
import { SectionTitle } from "./SectionTitle";

const STEPS = [
  { src: "/images/top/use_img01.png", ttl: "記録する", desc: <>気になった体調を、その場で記録。<br />強さや時間帯など、<br />詳しく残すこともできます。</>},
  { src: "/images/top/use_img02.png", ttl: "振り返る", desc: <>カテゴリーや期間で絞り込んで、<br />過去の記録をまとめて確認。</>},
  { src: "/images/top/use_img03.png", ttl: "伝える", desc: <>AI要約で期間の体調を<br />短くまとめて、<br />受診のときに医師へ。</>}
]

export default function HowToUse() {
  return (
    <section id="use" className="pt-25 md:pt-30 isolate relative after:absolute after:-z-10 after:top-5 md:after:top-10 after:-right-10 md:after:right-10 after:w-47.5 md:after:w-60 after:h-50 md:after:h-70 after:bg-[url('/images/top/shape03.webp')] after:bg-contain after:bg-no-repeat">
      <SectionTitle en="How to use">使い方</SectionTitle>

      <ol className="flex flex-col md:flex-row justify-center gap-15 md:gap-20 px-5">
        {STEPS.map((item) => (
          <li key={item.src} className="relative text-center
            not-last:after:absolute not-last:after:w-5 not-last:after:h-10
            not-last:after:bg-[url('/images/top/arrow01.png')] not-last:after:bg-contain not-last:after:bg-no-repeat
            not-last:after:left-1/2 not-last:after:-translate-x-1/2 not-last:after:-bottom-18 not-last:after:rotate-90
            md:not-last:after:left-auto md:not-last:after:translate-x-0 md:not-last:after:bottom-auto md:not-last:after:rotate-0
            md:not-last:after:top-35 md:not-last:after:-translate-y-1/2 md:not-last:after:-right-12.5">
            <Image src={item.src} width={600} height={440} alt="" className="w-87.5 md:w-75 h-auto pb-7.5" />
            <p className="text-[1.25rem] md:text-[1.375rem] font-bold pb-3 md:pb-2.5">{item.ttl}</p>
            <p className="text-15 md:text-base font-medium leading-[1.8]">{item.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
