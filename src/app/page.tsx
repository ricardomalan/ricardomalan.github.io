import { CharacterSheet } from "@/components/CharacterSheet";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Terminal } from "@/components/Terminal";
import { Timeline } from "@/components/Timeline";
import { Training } from "@/components/Training";
import { UniverseSwitcher } from "@/components/UniverseSwitcher";

export default function Home() {
  return (
    <>
      <a href="#temporadas" className="skip-link">
        Pular para as temporadas
      </a>
      <Nav />
      <main>
        <Hero />
        <Timeline />
        <CharacterSheet />
        <Training />
        <Contact />
      </main>
      <UniverseSwitcher />
      <Terminal />
    </>
  );
}
