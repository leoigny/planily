import type { EisenhowerMatrixResult, EisenhowerQuadrant } from '../../types/task.js';

export function calculateQuadrant(isUrgent: boolean, isImportant: boolean): EisenhowerQuadrant {
  if (isUrgent && isImportant) return 'Q1';
  if (!isUrgent && isImportant) return 'Q2';
  if (isUrgent && !isImportant) return 'Q3';
  return 'Q4';
}

export function getMatrixResult(isUrgent: boolean, isImportant: boolean): EisenhowerMatrixResult {
  const quadrant = calculateQuadrant(isUrgent, isImportant);

  const results: Record<EisenhowerQuadrant, EisenhowerMatrixResult> = {
    Q1: {
      quadrant: 'Q1',
      label: 'Do First',
      color: '#EF4444',
      sortOrder: 1,
    },
    Q2: {
      quadrant: 'Q2',
      label: 'Schedule',
      color: '#F97316',
      sortOrder: 2,
    },
    Q3: {
      quadrant: 'Q3',
      label: 'Delegate',
      color: '#EAB308',
      sortOrder: 3,
    },
    Q4: {
      quadrant: 'Q4',
      label: 'Eliminate',
      color: '#6B7280',
      sortOrder: 4,
    },
  };

  return results[quadrant];
}
