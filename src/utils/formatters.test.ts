import { describe, expect, it } from 'vitest';
import { formatCurrency } from './formatters';

describe('formatCurrency', () => {
  it('formats a positive number as BRL currency', () => {
    expect(formatCurrency(1234.56)).toBe('R$\u00a01.234,56');
  });

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('R$\u00a00,00');
  });

  it('formats a negative number', () => {
    const result = formatCurrency(-500);
    expect(result).toContain('500,00');
  });

  it('formats large numbers with thousands separators', () => {
    expect(formatCurrency(1000000)).toBe('R$\u00a01.000.000,00');
  });

  it('rounds to two decimal places', () => {
    expect(formatCurrency(99.999)).toBe('R$\u00a0100,00');
  });
});
