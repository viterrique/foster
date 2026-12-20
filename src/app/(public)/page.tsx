import { About } from "@/components/home/about";
import { FeaturedAnimals } from "@/components/home/featured-animals";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Mission />
      <FeaturedAnimals purpose="sale" />
      <FeaturedAnimals purpose="adoption" />
    </main>
  );
}
