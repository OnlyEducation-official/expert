import type { Metadata } from 'next';
import Index from './_components/Index';

export const metadata: Metadata = {
  title: 'Contact Ad Expert | Production-First Studio in Navi Mumbai & Mumbai',
  description:
    'Looking for a professional studio in Navi Mumbai or Mumbai? Contact Ad Expert to book a production-first creative space with multiple setups, backdrops, green screen & vanity facilities.',
};
export default function page() {
  return <Index />;
}
