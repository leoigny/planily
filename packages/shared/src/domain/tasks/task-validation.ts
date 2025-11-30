import { LIMITS } from '../../constants/limits.js';
import { ApplicationError, ErrorCode, type Result } from '../../types/errors.js';

export function validateTaskTitle(title: string): Result<string> {
  const trimmed = title.trim();

  if (trimmed.length === 0) {
    return {
      ok: false,
      error: new ApplicationError(ErrorCode.INVALID_INPUT, 'Task title cannot be empty'),
    };
  }

  return { ok: true, value: trimmed };
}

export function validateTaskDescription(description: string): Result<string> {
  const trimmed = description.trim();
  return { ok: true, value: trimmed };
}
