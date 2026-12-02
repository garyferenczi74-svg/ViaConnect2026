import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(__dirname, '..');

function read(rel: string): string {
  return readFileSync(resolve(ROOT, rel), 'utf-8');
}

describe('pricing tier card pop-out interaction', () => {
  const style = read('tierCardHoverStyle.tsx');
  const card = read('TierCard.tsx');
  const body = read('PricingCatalogBody.tsx');

  it('applies the shared hover class to every tier card', () => {
    expect(card).toContain('pricing-tier-card');
    expect(card).toContain('pricing-tier-card--recommended');
    expect(body).toContain('TierCardHoverStyle');
    expect(body).toContain('overflow-visible');
  });

  it('gates hover to fine pointers and keeps press and keyboard paths', () => {
    expect(style).toContain('@media (hover: hover) and (pointer: fine)');
    expect(style).toContain('.pricing-tier-card:hover');
    expect(style).toContain('.pricing-tier-card:focus-within');
    expect(style).toContain('.pricing-tier-card:active');
  });

  it('uses a lift-and-scale transform with a short ease-out transition', () => {
    expect(style).toContain('translateY(-8px) scale(1.03)');
    expect(style).toContain('220ms ease-out');
  });

  it('drops the transform when the user prefers reduced motion', () => {
    expect(style).toContain('@media (prefers-reduced-motion: reduce)');
    const reduced = style.slice(style.indexOf('prefers-reduced-motion'));
    expect(reduced).toContain('transform: none');
    expect(reduced).toContain('box-shadow');
    expect(reduced).toContain('border-color');
  });
});
