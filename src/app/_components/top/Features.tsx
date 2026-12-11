import Image from "next/image";
import { SectionTitle } from "./SectionTitle";

const FEATURE_ITEMS = [
  { src: "/images/top/features_img01.png", ttl: "AI要約", desc: <>指定した期間の記録を、<br />AIが短くまとめます。<br />医師に伝えるときのポイントも整理。</>},
  { src: "/images/top/features_img02.png", ttl: "かんたん記録", desc: <>日付・カテゴリー・メモだけで記録できます。<br />詳しく残したい人は、<br />強さ・時間帯・対処・次回受診日も。</>},
  { src: "/images/top/features_img03.png", ttl: "絞り込み", desc: <>カテゴリー・記録の種類・期間で、<br />見たい記録だけを表示。</>}
]

export default function Features() {
  return (
    <section id="features" className="pt-25 md:pt-30 isolate relative after:absolute after:-z-10 after:top-42 md:after:top-20 after:-left-20 md:after:left-10 after:w-65 md:after:w-100 after:h-54 md:after:h-83 after:bg-[url('/images/top/shape04.webp')] after:bg-contain after:bg-no-repeat">
      <SectionTitle en="Features">便利な機能</SectionTitle>

      <ul className="md:max-w-325 w-full mx-auto md:px-5 flex flex-col md:flex-row justify-center md:gap-18 
        relative isolate md:after:absolute md:after:-z-10 md:after:bg-[url('/images/top/features_flame_pc.svg')] md:after:w-315 md:after:h-131.5 md:after:bg-contain md:after:bg-no-repeat md:after:top-0 md:after:left-1/2 md:after:-translate-x-1/2 md:after:drop-shadow-[0_0.625rem_2.5rem_rgba(240,160,100,0.25)]
      ">
        {FEATURE_ITEMS.map((item) => (
          <li key={item.src} className="relative text-center pt-18 pb-10 md:pt-19
            before:absolute before:-z-20 before:top-0 before:left-1/2 before:-translate-x-1/2 before:w-125 before:h-125 before:rounded-full before:bg-white before:shadow-[0_0.625rem_2.5rem_rgba(240,160,100,0.25)]
            after:absolute after:-z-10 after:top-0 after:left-1/2 after:-translate-x-1/2 after:w-125 after:h-125 after:rounded-full after:bg-white
            md:before:hidden md:after:hidden">
            <Image src={item.src} width={560} height={440} alt="" className="w-70 h-auto pb-7.5 mx-auto" />
            <p className="text-[1.25rem] md:text-[1.375rem] font-bold pb-3 md:pb-2.5">{item.ttl}</p>
            <p className="text-15 md:text-base font-medium leading-[1.8]">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}