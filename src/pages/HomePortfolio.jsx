import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import CurrentRole from '@/components/sections/CurrentRole';
import GitHubStats from '@/components/sections/GitHubStats';
import Contact from '@/components/sections/Contact';

export default function PortfolioHome() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <CurrentRole />
      <GitHubStats />
      <Contact />
    </>
  );
}
