import { notFound, redirect } from 'next/navigation';
import { HELIX_REWARDS_ENABLED } from '@/lib/feature-flags';

export default function TokensPage() {
  if (!HELIX_REWARDS_ENABLED) {
    notFound();
  }
  redirect('/helix/arena');
}
