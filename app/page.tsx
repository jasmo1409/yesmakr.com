import { sortByDate } from '@/lib/template-order';
import LandingClient from './_components/landing-client';

export default function HomePage() {
  // Order on the day of the build. The browser sorts again for the visitor's own date.
  return <LandingClient initialTemplates={sortByDate(new Date())} />;
}
