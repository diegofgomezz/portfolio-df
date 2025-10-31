import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TextImage } from "@/components/TextImage";
import { MasonryGallery } from "@/components/MasonryGallery";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <div id="sobre">
        <TextImage />
      </div>
      <div id="galeria">
        <MasonryGallery />
      </div>
      <Contact />
    </main>
  );
}
