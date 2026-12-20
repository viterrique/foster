import { About } from "@/components/home/about";
import { Commitment } from "@/components/home/commitment";
import { ContactCTA } from "@/components/home/contact-cta";
import { FacilitiesGallery } from "@/components/home/facilities-gallery";
import { FeaturedAnimals } from "@/components/home/featured-animals";
import { Hero } from "@/components/home/hero";
import { Mission } from "@/components/home/mission";
import { Sustainability } from "@/components/home/sustainability";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Mission />
      <FeaturedAnimals purpose="sale" />
      <FeaturedAnimals purpose="adoption" />
      <Sustainability />
      <Commitment />
      <FacilitiesGallery />
      <ContactCTA />
    </main>
  );
}
