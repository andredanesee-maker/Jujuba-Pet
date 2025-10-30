import { Hero } from '@/app/_components/hero'; 
import { About } from './_components/about';
import { Services } from './_components/services';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
    </main>
  );
}