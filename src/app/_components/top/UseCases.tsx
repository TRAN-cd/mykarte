import Image from "next/image";
import { SectionTitle } from "./SectionTitle";

const CASES = [
  {
    ttl: "受診の前に",
    desc: "いつから、どんな症状が続いているかをまとめて、診察で伝える。",
    dots: "md:before:bottom-5 md:after:bottom-2",
  },
  {
    ttl: "季節の変わり目に",
    desc: "昨年の同じ時期の記録を見返して、早めに備える。",
    dots: "md:before:bottom-8 md:after:bottom-7",
  },
  {
    ttl: "自分の体調を知るために",
    desc: "記録を続けると、不調が出やすい時期やきっかけに気づける。",
    dots: "md:before:bottom-5 md:after:bottom-9",
  },
]

export default function UseCases() {
  return (
    <section id="use-cases" className="pt-25 md:pt-30 isolate relative 
      before:absolute before:-z-10 before:top-50 md:before:top-60 before:left-2 md:before:left-30
      before:w-15 md:before:w-23 before:h-13 md:before:h-19.5 before:bg-[url('/images/top/shape06.webp')] before:bg-contain before:bg-no-repeat
      after:absolute after:-z-10 after:-bottom-20 md:after:bottom-auto md:after:top-10 after:-right-5 md:after:right-10
      after:w-48 md:after:w-105.5 after:h-41 md:after:h-89.5 after:bg-[url('/images/top/shape05.webp')] after:bg-contain after:bg-no-repeat">
      <SectionTitle en="Use cases">活用シーン</SectionTitle>

      <div className="flex flex-col md:flex-row justify-center gap-7 md:gap-20 px-5">
        <Image src="/images/top/cases_img.png" width={1140} height={860} alt="" className="w-87.5 md:w-142.5 h-auto" /> 

        <ul className="flex flex-col gap-5 md:gap-15">
          {CASES.map((item) => (
            <li
              key={item.ttl}
              className={`relative text-lp-bubble-text bg-lp-bubble p-5 rounded-[1.25rem]
                before:absolute before:-left-3 before:w-6 before:h-6 before:rounded-full before:bg-lp-bubble
                after:absolute after:-left-8.5 after:w-3.5 after:h-3.5 after:rounded-full after:bg-lp-bubble
                before:top-5 after:top-3 md:before:top-auto md:after:top-auto
                ml-5 md:ml-0 md:odd:mr-5 md:even:ml-5
                ${item.dots}`}
            >
              <p className="text-[1.25rem] md:text-[1.375rem] font-bold pb-2.5">{item.ttl}</p>
              <p className="text-15 md:text-base font-medium">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}