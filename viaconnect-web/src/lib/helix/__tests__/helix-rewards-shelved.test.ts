import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { HELIX_REWARDS_ENABLED } from '@/lib/feature-flags';
import { featuresForTier, isHelixConsumerPerk, type PublicMembershipTier, type PublicPricingFeature } from '@/lib/pricing/catalog';
import { TIER_FEATURES, visibleTierFeatures } from '@/lib/pricing/tier-features';

const root = path.join(process.cwd(), 'src');

function src(rel: string): string {
  return readFileSync(path.join(root, rel), 'utf8');
}

const goldTier = (): PublicMembershipTier => ({
  id: 'gold',
  display_name: 'Gold',
  tier_level: 1,
  monthly_price_cents: 888,
  annual_price_cents: 8880,
  annual_savings_cents: 1776,
  description: null,
  is_family_tier: false,
  base_adults_included: 1,
  base_children_included: 0,
  max_adults_allowed: 1,
  additional_adult_price_cents: null,
  additional_children_chunk_price_cents: null,
  children_chunk_size: null,
  sort_order: 1,
});

const helixFeature: PublicPricingFeature = {
  id: 'helix_rewards_basic',
  display_name: 'Helix Rewards Earning & Redemption',
  category: 'rewards',
  minimum_tier_level: 1,
  requires_family_tier: false,
};

describe('Helix Rewards shelf flag', () => {
  it('is a typed compile-time constant set to false, not an env var', () => {
    expect(HELIX_REWARDS_ENABLED).toBe(false);
    const flagSrc = src('lib/feature-flags.ts');
    expect(flagSrc).toContain('export const HELIX_REWARDS_ENABLED = false as const');
    expect(flagSrc).toContain('Not env-overridable');
  });

  it('hides Helix pricing bullets even when a live catalog row exists', () => {
    expect(isHelixConsumerPerk(helixFeature)).toBe(true);
    const names = featuresForTier(goldTier(), [helixFeature]);
    expect(names).toEqual([]);
    expect(visibleTierFeatures('gold')).not.toContain('Helix Rewards earning and redemption');
    expect(visibleTierFeatures('platinum')).not.toContain('Helix Rewards Platinum tier (5x multiplier)');
    expect(visibleTierFeatures('platinum_family')).not.toContain('Family Helix Rewards pool');
    expect(TIER_FEATURES.gold).toContain('Helix Rewards earning and redemption');
  });

  it('gates consumer nav, helix routes, dashboard card, and 404 hint in source', () => {
    const sidebar = src('components/layout/Sidebar.tsx');
    const mobileNav = src('components/layout/MobileNavBar.tsx');
    const helixLayout = src('app/(app)/(consumer)/helix/layout.tsx');
    const tokens = src('app/(app)/(consumer)/tokens/page.tsx');
    const dashboard = src('components/dashboard/ConsumerDashboard.tsx');
    const hint = src('components/not-found/HelixAliasHint.tsx');
    const app404 = src('components/not-found/AppNotFoundView.tsx');

    expect(sidebar).toContain('HELIX_REWARDS_ENABLED');
    expect(sidebar).toContain('label: "Helix Rewards"');
    expect(mobileNav).toContain('HELIX_REWARDS_ENABLED');
    expect(mobileNav).toContain("label: 'Helix Rewards'");

    expect(helixLayout).toContain('if (!HELIX_REWARDS_ENABLED)');
    expect(helixLayout).toContain('notFound()');
    expect(tokens).toContain('if (!HELIX_REWARDS_ENABLED)');
    expect(tokens).toContain('notFound()');

    expect(dashboard).toContain('HELIX_REWARDS_ENABLED && (');
    expect(dashboard).toContain('<HelixRewardsSummary');
    expect(hint).toContain('!HELIX_REWARDS_ENABLED');
    expect(app404).toContain('HELIX_REWARDS_ENABLED && (');
    expect(app404).toContain('Helix Rewards');
  });
});
