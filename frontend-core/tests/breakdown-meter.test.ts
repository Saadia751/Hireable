import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BreakdownMeter } from '@/components/readiness/breakdown-meter';

function renderMeter(present: boolean) {
  return renderToStaticMarkup(createElement(BreakdownMeter, {
    label: 'GitHub',
    value: { present, rawScore: 0, weight: 0.2, weightedPoints: 0 },
  }));
}

describe('BreakdownMeter', () => {
  it('labels unprovided evidence without announcing a score or drawing a bar', () => {
    const html = renderMeter(false);
    expect(html).toContain('GitHub');
    expect(html).toContain('Not provided');
    expect(html).toContain('aria-label="GitHub: Not provided"');
    expect(html).not.toMatch(/out of 100|\/100|pts|width:/);
  });

  it('treats missing breakdown entries as not provided instead of 0/100', () => {
    const html = renderToStaticMarkup(createElement(BreakdownMeter, {
      label: 'LinkedIn',
      value: undefined,
    }));
    expect(html).toContain('LinkedIn');
    expect(html).toContain('Not provided');
    expect(html).toContain('aria-label="LinkedIn: Not provided"');
    expect(html).not.toMatch(/out of 100|\/100|pts|width:/);
  });

  it('keeps a measured zero visible', () => {
    const html = renderMeter(true);
    expect(html).toContain('GitHub score 0 out of 100');
    expect(html).toContain('0 / 20 pts');
    expect(html).toContain('width:0%');
  });
});
