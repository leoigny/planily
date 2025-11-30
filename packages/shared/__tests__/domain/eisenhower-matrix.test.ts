import { describe, expect, it } from 'vitest';
import { calculateQuadrant, getMatrixResult } from '../../src/domain/tasks/eisenhower-matrix';

describe('Eisenhower Matrix', () => {
  describe('calculateQuadrant', () => {
    it('should return Q1 for urgent and important', () => {
      expect(calculateQuadrant(true, true)).toBe('Q1');
    });

    it('should return Q2 for not urgent but important', () => {
      expect(calculateQuadrant(false, true)).toBe('Q2');
    });

    it('should return Q3 for urgent but not important', () => {
      expect(calculateQuadrant(true, false)).toBe('Q3');
    });

    it('should return Q4 for not urgent and not important', () => {
      expect(calculateQuadrant(false, false)).toBe('Q4');
    });
  });

  describe('getMatrixResult', () => {
    it('should return correct result for Q1', () => {
      const result = getMatrixResult(true, true);
      expect(result.quadrant).toBe('Q1');
      expect(result.label).toBe('Do First');
      expect(result.sortOrder).toBe(1);
    });

    it('should return correct result for Q2', () => {
      const result = getMatrixResult(false, true);
      expect(result.quadrant).toBe('Q2');
      expect(result.label).toBe('Schedule');
      expect(result.sortOrder).toBe(2);
    });
  });
});
