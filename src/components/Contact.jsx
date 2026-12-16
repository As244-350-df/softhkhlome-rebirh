import React, { useState } from "react"
import { motion } from 'framer-motion'
import emailjs from "@emailjs/browser"
import { useToast } from "../context/toastContext"

const SERVICE_KEY = import.meta.env.VITE_EMAILJS_SERVICE_KEY
const TEMPLATE_KEY = import.meta.env.VITE_EMAILJS_TEMPLATE_KEY
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const TEMPLATE2_KEY = import.meta.env.VITE_EMAILJS_TEMPLATE2_KEY

const PROJECT_TYPES = [
  'Website Design',
  'Custom Web App',
  'Graphic Design',
  'Consultation'
]

function Contact() {
  const { showToast } = useToast()
  const [submitting, setSubmitting] = useState(false)
  const [selectedType, setSelectedType] = useState('Website Design')
  const [formValues, setFormValues] = useState({ name: '', email: '', message: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [fallbackDraft, setFallbackDraft] = useState(null)

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    setFallbackDraft(null)
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateFields = ({ name, email, message }) => {
    const errors = {}
    if (!name.trim() || name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      errors.message = 'Please describe your project brief in at least 10 characters.'
    }
    return errors
  }

  const buildDirectLinks = ({ name, email, message, projectType }) => {
    const subject = encodeURIComponent(`[Softkhlome Inquiry] ${projectType} — ${name}`)
    const plainBody = [
      `Project Focus: ${projectType}`,
      `From: ${name} (${email})`,
      '',
      message
    ].join('\n')
    const mailtoUrl = `mailto:softkhlome@gmail.com?subject=${subject}&body=${encodeURIComponent(plainBody)}`
    const whatsappUrl = `https://api.whatsapp.com/send?phone=+265886522243&text=${encodeURIComponent(
      `Hi Softkhlome Studio,\n\n${plainBody}`
    )}`
    return { mailtoUrl, whatsappUrl, plainBody }
  }

  const handleCopyBrief = async () => {
    if (!fallbackDraft?.plainBody) return
    try {
      await navigator.clipboard.writeText(fallbackDraft.plainBody)
      showToast({
        type: 'success',
        title: 'Inquiry Copied',
        message: 'Your project brief has been copied to your clipboard.'
      })
    } catch {
      showToast({
        type: 'error',
        title: 'Copy Unavailable',
        message: 'Please select and copy your message directly from the brief box above.'
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      message: formValues.message.trim()
    }
    const errors = validateFields(trimmed)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      showToast({
        type: 'error',
        title: 'Check Form Details',
        message: 'Please complete the highlighted fields before sending.'
      })
      return
    }

    setFieldErrors({})
    setFallbackDraft(null)
    setSubmitting(true)
    const formattedMessage = `[Project Category: ${selectedType}]\n\n${trimmed.message}`

    if (!SERVICE_KEY || !PUBLIC_KEY || !TEMPLATE_KEY) {
      const links = buildDirectLinks({ ...trimmed, projectType: selectedType })
      setSubmitting(false)
      setFallbackDraft({
        ...trimmed,
        projectType: selectedType,
        ...links
      })
      showToast({
        type: 'info',
        title: 'Choose Direct Delivery Below',
        message: 'Direct form relay is inactive here. Use the pre-filled Email or WhatsApp buttons below to send immediately.'
      })
      return
    }

    emailjs.send(SERVICE_KEY, TEMPLATE_KEY, {
      name: trimmed.name,
      title: `Project Submission: ${selectedType}`,
      email: trimmed.email,
      message: formattedMessage,
    }, PUBLIC_KEY)
    .then(() => {
      if (!TEMPLATE2_KEY) {
        setSubmitting(false)
        setFormValues({ name: '', email: '', message: '' })
        showToast({
          type: 'success',
          title: 'Message Sent',
          message: `Thank you ${trimmed.name}! Your ${selectedType} inquiry was sent successfully. We will respond within 24 business hours.`
        })
        return
      }

      emailjs.send(SERVICE_KEY, TEMPLATE2_KEY, {
        name: "Softkhlome Team",
        title: "We have received your email",
        email: trimmed.email,
        message: `Dear ${trimmed.name},\n\nThank you for reaching out about ${selectedType}! We have received your inquiry and will get back to you within 24 business hours.`,
      }, PUBLIC_KEY)
      .then(() => {
        setSubmitting(false)
        setFormValues({ name: '', email: '', message: '' })
        showToast({
          type: 'success',
          title: 'Message Sent',
          message: `Thank you ${trimmed.name}! Your ${selectedType} inquiry was sent successfully. We'll respond within 24 business hours.`
        })
      })
      .catch((err) => {
        setSubmitting(false)
        setFormValues({ name: '', email: '', message: '' })
        showToast({
          type: 'error',
          title: 'Confirmation Email Issue',
          message: err?.message || 'Your message was received, though the confirmation email could not be delivered.'
        })
      })
    })
    .catch((err) => {
      const links = buildDirectLinks({ ...trimmed, projectType: selectedType })
      setSubmitting(false)
      setFallbackDraft({
        ...trimmed,
        projectType: selectedType,
        ...links
      })
      showToast({
        type: 'error',
        title: 'Submission Failed',
        message: err?.message || 'Unable to send via form relay right now. Use the pre-filled Email or WhatsApp buttons below.'
      })
    })
  }

  return (
    <section className="py-5 sk-cobalt-band" id="contact">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Header */}
        <div className="row justify-content-between align-items-end mb-5">
          <motion.div
            className="col-12 col-lg-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Start Your Project</span>
            <h2 className="section-title mb-2">
              Ready to <span className="sk-cobalt-sky">Build Together?</span>
            </h2>
            <p className="cobalt-lead mb-0" style={{ maxWidth: '56ch' }}>
              Share your project scope or reach our Lilongwe studio directly. We respond within one business day.
            </p>
          </motion.div>
          <div className="col-12 col-lg-4 text-lg-end mt-3 mt-lg-0">
            <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              &lt; 24h Business Response
            </span>
          </div>
        </div>

        {/* Open Architectural Two-Column Split (Clean Form Sheet Left + Open Direct Channels on Cobalt Right) */}
        <div className="row g-5 align-items-stretch">
          <div className="col-lg-7">
            <motion.div
              className="p-4 p-md-5 h-100"
              style={{
                backgroundColor: 'var(--bs-body-bg)',
                color: 'var(--bs-body-color)',
                borderRadius: '14px',
                boxShadow: '0 24px 52px -12px rgba(2, 10, 42, 0.35)'
              }}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="d-flex align-items-baseline justify-content-between gap-2 pb-3 mb-4 sk-hairline-bottom">
                <h3 className="mb-0" style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--bs-body-color)' }}>
                  Project Inquiry Brief
                </h3>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                  Direct Studio Intake
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                  <span className="form-label d-block" id="contact-project-focus-label">Project Focus</span>
                  <div
                    className="segmented-control w-100 justify-content-start"
                    role="group"
                    aria-labelledby="contact-project-focus-label"
                  >
                    {PROJECT_TYPES.map((type) => {
                      const isSelected = selectedType === type
                      return (
                        <button
                          type="button"
                          key={type}
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedType(type)
                            setFallbackDraft(null)
                          }}
                          className={`segmented-tab flex-grow-1 ${isSelected ? 'active' : ''}`}
                        >
                          {type}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      className={`form-control ${fieldErrors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. Chimwemwe Banda"
                      id="name"
                      name="name"
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {fieldErrors.name && (
                      <div id="contact-name-error" role="alert" className="invalid-feedback d-block">
                        {fieldErrors.name}
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                      placeholder="you@company.com"
                      id="email"
                      name="email"
                      value={formValues.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {fieldErrors.email && (
                      <div id="contact-email-error" role="alert" className="invalid-feedback d-block">
                        {fieldErrors.email}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label">Project Brief</label>
                  <textarea
                    className={`form-control ${fieldErrors.message ? 'is-invalid' : ''}`}
                    id="message"
                    rows="4"
                    name="message"
                    value={formValues.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Briefly describe your goals, timeline, and key features..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    required
                  ></textarea>
                  {fieldErrors.message && (
                    <div id="contact-message-error" role="alert" className="invalid-feedback d-block">
                      {fieldErrors.message}
                    </div>
                  )}
                </div>

                {fallbackDraft && (
                  <div
                    role="status"
                    className="p-3 mb-4 sk-hairline-top sk-hairline-bottom"
                    style={{ backgroundColor: 'var(--bg-surface-soft)' }}
                  >
                    <div className="d-flex align-items-start gap-2 mb-2">
                      <i className="bi bi-info-circle-fill mt-1" style={{ color: 'var(--bs-link-color)' }} aria-hidden="true"></i>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--bs-body-color)' }}>
                          Send Your Prepared {fallbackDraft.projectType} Brief Directly
                        </strong>
                        <span style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)' }}>
                          Automated web form relay is not configured in this environment. Your message is preserved above—choose your preferred channel to send it now:
                        </span>
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-2 mt-3">
                      <a href={fallbackDraft.mailtoUrl} className="btn btn-primary btn-sm">
                        <i className="bi bi-envelope-fill" aria-hidden="true"></i>
                        <span>Send via Email App</span>
                      </a>
                      <a
                        href={fallbackDraft.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent btn-sm"
                      >
                        <i className="bi bi-whatsapp" aria-hidden="true"></i>
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="btn btn-brand-outline btn-sm"
                      >
                        <i className="bi bi-clipboard" aria-hidden="true"></i>
                        <span>Copy Brief</span>
                      </button>
                    </div>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="btn btn-accent btn-lg w-100"
                  disabled={submitting}
                  whileTap={{ scale: 0.98 }}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span>Sending Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Request</span>
                      <i className="bi bi-send-fill" aria-hidden="true"></i>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* Right Open Direct Channels on Cobalt Canvas (No Boxed Card) */}
          <motion.div
            className="col-lg-5 d-flex flex-column justify-content-between py-lg-3"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <span className="sk-cobalt-sky d-block mb-1" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Lilongwe Studio
              </span>
              <h3 style={{ margin: '0 0 0.5rem', fontWeight: 800, color: '#FFFFFF', fontSize: '1.65rem' }}>
                Direct Channels
              </h3>
              <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>
                Prefer an immediate conversation? Reach our studio directly via email, phone, or WhatsApp.
              </p>

              <div className="d-flex flex-column mb-4">
                <div className="py-3 d-flex align-items-start gap-3 sk-cobalt-hairline-top">
                  <i className="bi bi-geo-alt-fill mt-1" style={{ color: '#7DD3FC', fontSize: '1.15rem' }} aria-hidden="true"></i>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: '#FFFFFF' }}>Studio Address</strong>
                    <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.88rem' }}>26 Bunda Mitundu, Lilongwe, Malawi</span>
                  </div>
                </div>

                <div className="py-3 d-flex align-items-start gap-3 sk-cobalt-hairline-top">
                  <i className="bi bi-envelope-fill mt-1" style={{ color: '#7DD3FC', fontSize: '1.15rem' }} aria-hidden="true"></i>
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: '#FFFFFF' }}>Email</strong>
                    <a href="mailto:softkhlome@gmail.com" className="text-break" style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 600, textDecoration: 'underline' }}>
                      softkhlome@gmail.com
                    </a>
                  </div>
                </div>

                <div className="py-3 d-flex align-items-start gap-3 sk-cobalt-hairline-top sk-cobalt-hairline-bottom">
                  <i className="bi bi-telephone-fill mt-1" style={{ color: '#7DD3FC', fontSize: '1.15rem' }} aria-hidden="true"></i>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem', color: '#FFFFFF' }}>Phone &amp; WhatsApp</strong>
                    <a href="tel:+265886522243" className="tabular-nums" style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 600, textDecoration: 'underline' }}>
                      +265 886 522 243
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <a
                href="https://api.whatsapp.com/send?phone=+265886522243&text=Hi%20Brian,%20I'm%20interested%20in%20Softkhlome's%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-100"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#001B73',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.8rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 24px rgba(2, 10, 42, 0.28)'
                }}
              >
                <i className="bi bi-whatsapp fs-5" style={{ color: '#004CF6' }} aria-hidden="true"></i>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
