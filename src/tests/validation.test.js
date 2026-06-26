import { describe, it, expect } from 'vitest'
import {
  validateName,
  validateEmail,
  validateMessage,
  validateContactForm,
  hasErrors,
} from '../utils/validation'

describe('validateName', () => {
  it('rejects empty values', () => {
    expect(validateName('')).toBe('Name is required.')
    expect(validateName('   ')).toBe('Name is required.')
  })

  it('rejects names shorter than 2 characters', () => {
    expect(validateName('A')).toBe('Name must be at least 2 characters.')
  })

  it('accepts a valid name', () => {
    expect(validateName('Abhinav')).toBe('')
  })
})

describe('validateEmail', () => {
  it('rejects empty values', () => {
    expect(validateEmail('')).toBe('Email is required.')
  })

  it('rejects malformed emails', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address.')
    expect(validateEmail('missing@domain')).toBe('Enter a valid email address.')
  })

  it('accepts a valid email', () => {
    expect(validateEmail('student@example.com')).toBe('')
  })
})

describe('validateMessage', () => {
  it('rejects messages under 10 characters', () => {
    expect(validateMessage('short')).toBe('Message should be at least 10 characters.')
  })

  it('accepts a long enough message', () => {
    expect(validateMessage('This is a sufficiently long message.')).toBe('')
  })
})

describe('validateContactForm / hasErrors', () => {
  it('returns errors for an empty form and reports hasErrors = true', () => {
    const errors = validateContactForm({ name: '', email: '', message: '' })
    expect(errors.name).toBeTruthy()
    expect(errors.email).toBeTruthy()
    expect(errors.message).toBeTruthy()
    expect(hasErrors(errors)).toBe(true)
  })

  it('returns no errors for a valid form and reports hasErrors = false', () => {
    const errors = validateContactForm({
      name: 'Abhinav Chaitanya Vasam',
      email: 'abhinav@example.com',
      message: 'Hello, I would love to collaborate on a project.',
    })
    expect(hasErrors(errors)).toBe(false)
  })
})
