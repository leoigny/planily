import { LIMITS } from '../../constants/limits.js';
import { ApplicationError, ErrorCode, type Result } from '../../types/errors.js';

export function validateNoteContent(content: string): Result<string> {
  const trimmed = content.trim();

  if (trimmed.length === 0) {
    return {
      ok: false,
      error: new ApplicationError(ErrorCode.INVALID_INPUT, 'Note content cannot be empty'),
    };
  }

  if (trimmed.length > LIMITS.NOTE_MAX_LENGTH) {
    return {
      ok: false,
      error: new ApplicationError(
        ErrorCode.NOTE_TOO_LONG,
        `Note content exceeds maximum length of ${LIMITS.NOTE_MAX_LENGTH} characters`,
        { length: trimmed.length, maxLength: LIMITS.NOTE_MAX_LENGTH },
      ),
    };
  }

  return { ok: true, value: trimmed };
}
