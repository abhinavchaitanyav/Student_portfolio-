// Small, framework-free validation helpers.
// Kept separate from components so they're easy to unit test
// and reuse across forms.

export function validateName(value) {
  if (!value || !value.trim()) return 'Name is required.'
  if (value.trim().length < 2) return 'Name must be at least 2 characters.'
  return ''
}

export function validateEmail(value) {
  if (!value || !value.trim()) return 'Email is required.'
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!pattern.test(value.trim())) return 'Enter a valid email address.'
  return ''
}

export function validateMessage(value) {
  if (!value || !value.trim()) return 'Message is required.'
  if (value.trim().length < 10) return 'Message should be at least 10 characters.'
  return ''
}

// Runs all field validators and returns an object of
// fieldName -> errorMessage (empty string = valid).
export function validateContactForm({ name, email, message }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    message: validateMessage(message),
  }
}

export function hasErrors(errors) {
  return Object.values(errors).some((msg) => msg !== '')
}
