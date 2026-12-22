import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Nav from "./components/sections/Nav";
import Skills from "./components/sections/Skills";
import Work from "./components/sections/Work";

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
