import Header from "../_components/Header";
import Footer from "../_components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col flex-1 bg-[url('/images/shared/bg.webp')] bg-no-repeat bg-cover bg-fixed">
      <Header variant="fixed" />
      <main className="flex-1 flex pt-25 pb-8 px-3 md:pt-16 md:pb-0 md:px-0">
        {children}
      </main>
      <Footer />
    </div>
  );
}
