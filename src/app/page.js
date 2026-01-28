import Hero from '@/components/Hero';
import Features from '@/components/Features';
import LiveCatalogue from '@/components/LiveCatalogue';
import RecentProjects from '@/components/RecentProjects';
import Pricing from '@/components/Pricing';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <LiveCatalogue />
      <RecentProjects />
      <Pricing />
    </>
  );
}
