import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Lineup from '@/components/sections/Lineup';
import Battle from '@/components/sections/Battle';
import Zones from '@/components/sections/Zones';
import Looks from '@/components/sections/Looks';
import Food from '@/components/sections/Food';
import Partners from '@/components/sections/Partners';
import Fanwall from '@/components/sections/Fanwall';
import Tickets from '@/components/sections/Tickets';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Lineup />
        <Battle />
        <Zones />
        <Looks />
        <Food />
        <Partners />
        <Fanwall />
        <Tickets />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
