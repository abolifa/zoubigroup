import { Companies } from "./components/companies";
import { Hero } from "./components/hero";

export default function Home() {
  return (
    <main className="bg-[#141513] font-sans text-[#f3eee6]">
      <Hero />
      <Companies />
    </main>
  );
}
