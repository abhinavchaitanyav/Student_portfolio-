import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from '../components/ContactForm'

// This is an integration test: it exercises the controlled inputs,
// live validation (useEffect), the uncontrolled file input (useRef),
// localStorage-backed draft saving (useLocalStorage / useEffect) and
// the submit flow together, rather than testing any single unit.
describe('ContactForm (integration)', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('shows validation errors for empty required fields after they are touched', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    const nameInput = screen.getByLabelText('Name')
    await user.click(nameInput)
    await user.tab() // blur without typing anything

    expect(await screen.findByText('Name is required.')).toBeInTheDocument()
  })

  it('submits successfully with valid input, shows a success message and resets the form', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText('Name'), 'Abhinav Chaitanya Vasam')
    await user.type(screen.getByLabelText('Email'), 'abhinav@example.com')
    await user.type(
      screen.getByLabelText('Message'),
      'Hi! I really liked your VenueFast project and would love to chat.'
    )

    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(
      await screen.findByText(/thanks! your message has been noted/i)
    ).toBeInTheDocument()

    // Form fields should be cleared after a successful submit.
    await waitFor(() => {
      expect(screen.getByLabelText('Name')).toHaveValue('')
      expect(screen.getByLabelText('Email')).toHaveValue('')
      expect(screen.getByLabelText('Message')).toHaveValue('')
    })
  })

  it('blocks submission and shows an error when the email is invalid', async () => {
    render(<ContactForm />)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText('Name'), 'Abhinav Chaitanya Vasam')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.type(
      screen.getByLabelText('Message'),
      'This message is definitely long enough.'
    )

    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByText(/thanks! your message has been noted/i)).not.toBeInTheDocument()
  })
})
