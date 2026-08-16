import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Game from "@/components/Game";

export default function Home() {
  return (
    <div className="flex flex-col grow bg-[url('/background.jpg')] bg-no-repeat bg-cover">
      <Header />
      <Game />
      <Footer />
    </div>
  );
}