import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <div className="bg-ink px-4 py-2 text-center text-xs text-paper">Testseite für den LumSnap Fix Agent · keine offizielle Website von On</div>
      <main>
        <Hero />
        <Categories />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
