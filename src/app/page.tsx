import Header from "./_components/Header"
import Footer from "./_components/Footer"
import Mv from "./_components/top/Mv";
import About from "./_components/top/About";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-lp-bg">
      <Header variant="floating" />
      <main className="flex-1" data-page="lp">
        <Mv />
        <About />


        <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
        {/* <div className="font-bold text-6xl w-full flex justify-center items-center h-[80vh]">
          Topページコンテンツ
        </div> */}
      </main>
      <Footer />
    </div>
  );
}
