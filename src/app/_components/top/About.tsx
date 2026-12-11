import Image from "next/image";
import { SectionTitle } from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="pt-25 md:pt-30 isolate relative after:absolute after:-z-10 after:top-40 md:after:top-20 after:-left-10 md:after:left-10 after:w-47.5 md:after:w-80 after:h-50 md:after:h-70 after:bg-[url('/images/top/shape02.webp')] after:bg-contain after:bg-no-repeat">
      <SectionTitle en="About">
        <Image src="/images/top/logo.svg" width={190} height={46} alt="myカルテ" className="w-30.5 md:w-47.5 h-auto pt-0.5 md:pt-0" />
        <span>とは</span>
      </SectionTitle>

      <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-12.5 px-5">
        <div className="flex flex-col gap-5 text-15 md:text-[1.0625rem] font-medium leading-[1.8]">
          <p className="text-[1.25rem] md:text-[1.375rem] font-bold">
            記憶に頼らず、記録に頼る。
          </p>
          <p>
            受診のとき「いつから？どんな症状？」と聞かれて、
            <br className="hidden md:block" />
            うまく答えられなかったことはありませんか。
          </p>
          <p>
            毎年同じ時期に気になる不調も、
            <br className="hidden md:block" />
            時間がたつと思い出せなくなります。
          </p>
          <p>
            myカルテは、気になった体調を手軽に記録して、
            <br className="hidden md:block" />
            必要なときに手軽に振り返るための健康記録アプリです。
            <br className="hidden md:block" />
            AI要約を使えば、長い期間の記録も短く振り返れます。
          </p>
        </div>
        <Image
          src="/images/top/about_img.png"
          width={868}
          height={1076}
          alt=""
          className="w-70 md:w-75 h-auto mx-auto md:mx-0 md:-mt-10"
        />
      </div>
    </section>
  );
}
