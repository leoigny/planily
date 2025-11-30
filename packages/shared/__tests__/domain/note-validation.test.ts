import { describe, expect, it } from 'vitest';
import { LIMITS } from '../../src/constants/limits';
import { validateNoteContent } from '../../src/domain/notes/note-validation';
import { ErrorCode } from '../../src/types/errors';

describe('Note Validation', () => {
  describe('validateNoteContent', () => {
    it('should accept valid content', () => {
      const result = validateNoteContent('Valid note content');
      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value).toBe('Valid note content');
      }
    });

    it('should trim whitespace', () => {
      const result = validateNoteContent('  Content with spaces  ');
      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value).toBe('Content with spaces');
      }
    });

    it('should reject empty content', () => {
      const result = validateNoteContent('   ');
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.code).toBe(ErrorCode.INVALID_INPUT);
      }
    });

    it('should reject content exceeding max length', () => {
      const longContent = 'a'.repeat(LIMITS.NOTE_MAX_LENGTH + 1);
      const result = validateNoteContent(longContent);
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error.code).toBe(ErrorCode.NOTE_TOO_LONG);
      }
    });

    it('should accept content at max length', () => {
      const maxContent = 'a'.repeat(LIMITS.NOTE_MAX_LENGTH);
      const result = validateNoteContent(maxContent);
      expect(result.ok).toBe(true);
    });
  });
});
