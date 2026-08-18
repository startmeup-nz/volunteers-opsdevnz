import { describe, expect, it } from 'vitest';

import { site } from '@/lib/site';

describe('public site configuration', () => {
  it('uses HTTPS for public links', () => {
    expect(site.url).toMatch(/^https:\/\//);
    expect(site.repository).toMatch(/^https:\/\//);
    expect(site.onboarding).toMatch(/^https:\/\//);
  });
});
