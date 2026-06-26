import { useEffect, useRef, useState } from 'react'
import { validateContactForm, hasErrors } from '../utils/validation'
import { useLocalStorage } from '../hooks/useLocalStorage'

const EMPTY_FORM = { name: '', email: '', message: '' }
const EMPTY_ERRORS = { name: '', email: '', message: '' }

export default function ContactForm() {
  // --- Controlled inputs (useState) ---------------------------------
  // Every keystroke updates `form`, so we always have the current value
  // in JS state. This is what lets us validate live and persist a draft.
  const [form, setForm] = useLocalStorage('portfolio-contact-draft', EMPTY_FORM)
  const [errors, setErrors] = useState(EMPTY_ERRORS)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | success

  // --- Uncontrolled input (useRef) -----------------------------------
  // The "attach resume" file input is left uncontrolled — the DOM owns
  // its value. We only read it (via the ref) at submit time, which is
  // the standard pattern for file inputs.
  const fileInputRef = useRef(null)
  const [fileName, setFileName] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  // Live-validate whenever the form changes.
  useEffect(() => {
    setErrors(validateContactForm(form))
  }, [form])

  function handleFileChange() {
    const file = fileInputRef.current?.files?.[0]
    setFileName(file ? file.name : '')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const currentErrors = validateContactForm(form)
    setErrors(currentErrors)
    setTouched({ name: true, email: true, message: true })

    if (hasErrors(currentErrors)) {
      setStatus('idle')
      return
    }

    // No backend here — this is a static portfolio. We just show a
    // success message and reset the form + draft + file input.
    setStatus('success')
    setForm(EMPTY_FORM)
    setTouched({})
    setFileName('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          className="input"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your name"
        />
        {touched.name && errors.name && (
          <p className="field-error" role="alert">{errors.name}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
        />
        {touched.email && errors.email && (
          <p className="field-error" role="alert">{errors.email}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          className="input"
          rows={5}
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="What would you like to say?"
        />
        {touched.message && errors.message && (
          <p className="field-error" role="alert">{errors.message}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="resume">Attach a file (optional)</label>
        <input
          id="resume"
          name="resume"
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="input input-file"
        />
        {fileName && <p className="file-name">Selected: {fileName}</p>}
      </div>

      <button type="submit" className="btn btn-primary">
        Send message
      </button>

      {status === 'success' && (
        <p className="form-success fade-in" role="status">
          Thanks! Your message has been noted (demo only — nothing was sent).
        </p>
      )}

      <p className="form-hint">
        Your draft is saved locally as you type, so you won't lose it on refresh.
      </p>
    </form>
  )
}
