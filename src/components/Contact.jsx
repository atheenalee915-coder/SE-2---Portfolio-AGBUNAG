import { useState, useCallback } from 'react'
import RevealOnScroll from './RevealOnScroll'

const initialForm = { name: '', email: '', message: '' }
const initialErrors = { name: '', email: '', message: '' }

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [formMessage, setFormMessage] = useState(null)
  const [showToast, setShowToast] = useState(false)

  const validateField = useCallback((field, value) => {
    switch (field) {
      case 'name':
        if (!value.trim()) return 'Full name is required.'
        if (value.trim().length < 2) return 'Name must be at least 2 characters.'
        return ''
      case 'email':
        if (!value.trim()) return 'Email is required.'
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.'
        return ''
      case 'message':
        if (!value.trim()) return 'Message is required.'
        if (value.trim().length < 10) return 'Message must be at least 10 characters.'
        return ''
      default:
        return ''
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const getInputClass = (field) => {
    if (!touched[field]) return ''
    return errors[field] ? 'input-error' : 'input-success'
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })

    const nameErr = validateField('name', form.name)
    const emailErr = validateField('email', form.email)
    const messageErr = validateField('message', form.message)

    setErrors({ name: nameErr, email: emailErr, message: messageErr })

    if (nameErr || emailErr || messageErr) return

    setLoading(true)
    setFormMessage(null)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setFormMessage({ type: 'success', text: 'Message sent successfully! I will get back to you soon.' })
        setForm(initialForm)
        setTouched({})
        setErrors(initialErrors)
        setShowToast(true)
        setTimeout(() => setShowToast(false), 3200)
      } else {
        setFormMessage({ type: 'error', text: 'Something went wrong. Please try again.' })
      }
    } catch {
      setFormMessage({ type: 'error', text: 'Network error. Please check your connection and try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <RevealOnScroll>
          <h2 className="section-title">Get In Touch</h2>
        </RevealOnScroll>

        <div className="contact-wrapper">
          <RevealOnScroll>
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={getInputClass('name')}
                    placeholder="Your full name"
                  />
                  <span className="form-error">{touched.name && errors.name}</span>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={getInputClass('email')}
                    placeholder="your@email.com"
                  />
                  <span className="form-error">{touched.email && errors.email}</span>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={getInputClass('message')}
                    placeholder="Write your message here..."
                    rows={5}
                  ></textarea>
                  <span className="form-error">{touched.message && errors.message}</span>
                </div>

                {formMessage && (
                  <div className={`form-message ${formMessage.type}`}>
                    {formMessage.text}
                  </div>
                )}

                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading && <span className="spinner"></span>}
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      {showToast && (
        <div className="toast">Message sent successfully!</div>
      )}
    </section>
  )
}