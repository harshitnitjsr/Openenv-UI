import InteractiveCockpits from "./components/InteractiveCockpits";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen pt-24 pb-16">
      <Navbar />
      <InteractiveCockpits />
    </main>
  );
}
