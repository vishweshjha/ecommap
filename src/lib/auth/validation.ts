/**
 * Shared auth validation helpers.
 */

export function validateEmail(email: unknown): email is string {
  if (typeof email !== "string" || !email.trim()) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

export function validatePasswordLength(password: unknown): password is string {
  if (typeof password !== "string") return false;
  return password.length >= 8;
}

export function validatePasswordStrong(password: string): boolean {
  if (password.length < 8) return false;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  return hasLower && hasUpper && (hasNumber || hasSpecial);
}
