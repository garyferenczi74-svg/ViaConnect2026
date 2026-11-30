import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  sessionFrom: vi.fn(),
  createAdminClientOrNull: vi.fn(),
}));

vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.sessionFrom,
  }),
}));

vi.mock('@/lib/supabase/admin', () => ({
  createAdminClient: () => {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL not configured');
  },
  createAdminClientOrNull: () => mocks.createAdminClientOrNull(),
}));

vi.mock('@/lib/utils/safe-log', () => ({
  safeLog: { warn: vi.fn(), error: vi.fn(), info: vi.fn() },
}));

import { GET } from '@/app/api/integrations/wearable-tiles/route';

const USER_TABLES = [
  'connected_sources',
  'apple_health_imports',
  'wearable_body_composition',
  'wearable_sleep_sessions',
  'wearable_recovery',
  'wearable_workouts',
  'wearable_daily_vitals',
  'wearable_events',
];

function emptyQuery() {
  const result = { data: [], error: null };
  const chain: {
    select: () => typeof chain;
    eq: () => typeof chain;
    is: () => typeof chain;
    in: () => typeof chain;
    order: () => typeof chain;
    limit: () => typeof chain;
    maybeSingle: () => typeof chain;
    then: Promise<typeof result>['then'];
  } = {
    select: () => chain,
    eq: () => chain,
    is: () => chain,
    in: () => chain,
    order: () => chain,
    limit: () => chain,
    maybeSingle: () => chain,
    then: (onFulfilled, onRejected) => Promise.resolve(result).then(onFulfilled, onRejected),
  };
  return chain;
}

beforeEach(() => {
  mocks.getUser.mockReset();
  mocks.sessionFrom.mockReset();
  mocks.createAdminClientOrNull.mockReset();
  mocks.createAdminClientOrNull.mockReturnValue(null);
  mocks.sessionFrom.mockImplementation(() => emptyQuery());
});

describe('GET /api/integrations/wearable-tiles when admin env is missing', () => {
  it('returns 200 with no tokens instead of 500', async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: 'user-1' } } });

    const res = await GET(new NextRequest('http://localhost/api/integrations/wearable-tiles'));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.error).toBeUndefined();
    expect(Array.isArray(body.tiles)).toBe(true);
    expect(body.tiles.length).toBeGreaterThan(0);
    expect(body.scoreDetail).toBeDefined();
    expect(body).toHaveProperty('lastUpdatedAt');
    expect(body).toHaveProperty('bedtimeStrip');
    expect(body).toHaveProperty('whoopConfigured');
    expect(body).toHaveProperty('ouraConfigured');

    const tables = mocks.sessionFrom.mock.calls.map((call) => call[0]);
    for (const table of USER_TABLES) {
      expect(tables).toContain(table);
    }
    expect(tables).not.toContain('wearable_oauth_tokens');
    expect(tables).not.toContain('arnold_user_profiles');
    expect(mocks.createAdminClientOrNull).toHaveBeenCalled();
  });
});
