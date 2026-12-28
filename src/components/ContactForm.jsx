import { useEffect, useRef, useState } from 'react';
import { sendMessage, validate } from '../contact.js';
import { contact, person } from '../data/content.js';
import { holdPage } from '../motion/engine.js';

const empty = { name: '', email: '', message: '' };

function Field({ name, label, error, value, onChange, ...rest }) {
  const Tag = name === 'message' ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <Tag id={`contact-${name}`} name={name} value={value} onChange={e => onChange(name, e.target.value)} required
        aria-invalid={!!error} aria-describedby={error ? `contact-${name}-error` : undefined} {...rest} />
      {error && <p className="field-error" id={`contact-${name}-error`}>{error}</p>}
    </div>
  );
}

export default function ContactForm({ open, onClose }) {
  const box = useRef(null), form = useRef(null), done = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';
  const sent = status === 'sent';

  useEffect(() => {
    if (!open) return;
    box.current.showModal();
    holdPage(true);
    return () => holdPage(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    box.current.scrollTop = 0;
    if (sent) done.current.focus();
    else form.current.elements.namedItem('name').focus({ preventScroll: true });
  }, [open, sent]);

  const change = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
    if (status === 'error') setStatus('idle');
  };

  const submit = async e => {
    e.preventDefault();
    if (sending || form.current.elements.botcheck.checked) return;
    const found = validate(values);
    if (form.current.elements.email.validity.typeMismatch) found.email = 'Enter a valid email address.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current.elements.namedItem(first).focus();
      return;
    }
    setStatus('sending');
    try {
      await sendMessage(values);
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  // Closing an unfinished message keeps the draft, including after a failed request.
  const closed = () => {
    if (sent) setStatus('idle');
    setErrors({});
    onClose();
  };
  const close = () => box.current.close();
  const field = name => ({ name, value: values[name], error: errors[name], onChange: change, readOnly: sending });

  return (
    <dialog className="sheet" ref={box} aria-labelledby="contact-form-title" data-lenis-prevent onClose={closed}
      onClick={e => e.target === box.current && close()}>
      <div className="sheet-in">
        <button type="button" className="sheet-close" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
        <h3 id="contact-form-title">{sent ? 'Message sent' : contact.button}</h3>
        {sent ? (
          <div className="sheet-success">
            <p role="status" className="sheet-note">Thanks for reaching out. I’ll reply by email.</p>
            <button ref={done} type="button" className="pill" onClick={close}>Done</button>
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <p className="sheet-note">{contact.formText}</p>
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
            <div className="pair">
              <Field {...field('name')} label="Name" type="text" autoComplete="name" maxLength={100} />
              <Field {...field('email')} label="Email" type="email" inputMode="email" autoComplete="email" maxLength={254} />
            </div>
            <Field {...field('message')} label="Message" rows={4} maxLength={5000} />
            {status === 'error' && (
              <p role="alert" className="sheet-info">
                I couldn’t confirm delivery. Please try again or email <a href={`mailto:${person.email}`}>{person.email}</a>.
              </p>
            )}
            <div className="sheet-actions">
              <button type="submit" className="pill" disabled={sending}>
                {sending ? 'Sending…' : status === 'error' ? 'Try again' : 'Send message'}
                {!sending && <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d="m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3" />
                </svg>}
              </button>
              <span role="status">{sending ? 'Sending your message…' : 'Powered by Web3Forms'}</span>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
