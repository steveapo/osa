import Header from "@/components/Header";
import Overview from "@/components/Overview";
import Stages from "@/components/Stages";
import Updates from "@/components/Updates";
import Documents from "@/components/Documents";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Overview />
        <div className="mx-auto max-w-6xl px-6">
          <hr className="border-border" />
        </div>
        <Stages />
        <div className="mx-auto max-w-6xl px-6">
          <hr className="border-border" />
        </div>
        <Updates />
        <div className="mx-auto max-w-6xl px-6">
          <hr className="border-border" />
        </div>
        <Documents />
        <div className="mx-auto max-w-6xl px-6">
          <hr className="border-border" />
        </div>
        <Team />
      </main>
      <Footer />
    </div>
  );
}
