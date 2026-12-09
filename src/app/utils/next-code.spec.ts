import { describe, expect, it } from 'vitest';
import { nextCode } from './next-code';

describe('nextCode', () => {
  it('parte desde la base', () => {
    expect(nextCode('CTR-', [], 200)).toBe('CTR-201');
  });

  it('usa el mayor código existente, no la cantidad de registros', () => {
    // 9 controles (se eliminó CTR-205): antes resultaba CTR-210, repetido.
    const codes = ['CTR-201', 'CTR-202', 'CTR-203', 'CTR-204', 'CTR-206', 'CTR-207', 'CTR-208', 'CTR-209', 'CTR-210'];
    expect(nextCode('CTR-', codes, 200)).toBe('CTR-211');
  });

  it('respeta códigos importados o con ceros e ignora otros prefijos', () => {
    expect(nextCode('CTR-', ['ctr-0450', 'RGO-999', 'CTR-101', null], 200)).toBe('CTR-451');
    expect(nextCode('RGO-', ['CTR-500'], 100)).toBe('RGO-101');
  });
});
