import Header from "./_components/Header"
import Footer from "./_components/Footer"
import Mv from "./_components/top/Mv";
import About from "./_components/top/About";
import HowToUse from "./_components/top/HowToUse";
import Features from "./_components/top/Features";
import UseCases from "./_components/top/UseCases";
import Faq from "./_components/top/Faq";
import FixedCta from "./_components/top/FixedCta";
import FadeIn from "./_components/top/FadeIn";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-lp-bg overflow-x-clip pb-20 md:pb-0">
      <Header variant="floating" />
      <main className="flex-1 pb-25 md:pb-30" data-page="lp">
        <FadeIn><Mv /></FadeIn>
        <FadeIn><About /></FadeIn>
        <FadeIn><HowToUse /></FadeIn>
        <FadeIn><Features /></FadeIn>
        <FadeIn><UseCases /></FadeIn>
        <FadeIn><Faq /></FadeIn>
      </main>
      <Footer />
      <FixedCta />
    </div>
  );
}
