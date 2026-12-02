import { Slot } from 'expo-router';
import {
  DashboardShell,
  NavItem,
} from '../../src/components/shared/DashboardShell';
import { HELIX_REWARDS_ENABLED } from '../../src/lib/feature-flags';

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: '🏠', href: '/(consumer)' },
  ...(HELIX_REWARDS_ENABLED
    ? [{ label: 'Helix', icon: '🏆', href: '/(consumer)/helix' } satisfies NavItem]
    : []),
  { label: 'Supplements', icon: '💊', href: '/(consumer)/supplements' },
  { label: 'Genetics', icon: '🧬', href: '/(consumer)/genetics' },
  { label: 'Profile', icon: '👤', href: '/(consumer)/profile' },
];

export default function ConsumerLayout() {
  return (
    <DashboardShell
      navItems={NAV_ITEMS}
      portalName="Personal Wellness"
      portalColor="#224852"
    >
      <Slot />
    </DashboardShell>
  );
}
