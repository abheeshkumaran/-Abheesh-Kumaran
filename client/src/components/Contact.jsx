import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { sendMessage } from '../services/api.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact({ profile }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const openMail = () => {
    const subject = encodeURIComponent(form.subject || `Hello from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', text: 'Sending…' });
    const res = await sendMessage(form);

    if (res.ok) {
      setForm(EMPTY);
      setStatus({ state: 'done', text: 'Thank you. Your message has been sent.' });
    } else if (res.fallback) {
      // No database connected yet: hand the message to the visitor's email app.
      openMail();
      setStatus({ state: 'done', text: 'Your email app has opened with the message ready to send.' });
    } else {
      setStatus({ state: 'error', text: res.error || 'Something went wrong. Please email me directly.' });
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal variant="fade" className="section-label">
          <span>06</span>
          <span className="section-label__line" />
          <span>Contact</span>
        </Reveal>

        <Reveal as="h2" variant="mask" className="contact__title">
          <span>
            Let’s work <em>together.</em>
          </span>
        </Reveal>

        <div className="contact__grid">
          <div className="contact__details">
            <Reveal as="p" className="lead">
              I am open to Junior Project Manager, Project Coordinator and Business Development roles. The quickest
              way to reach me is by phone or email.
            </Reveal>
            <Reveal delay={100}>
              <a className="contact__link" href={`mailto:${profile.email}`}>
                <span className="contact__k">Email</span>
                <span className="contact__v">{profile.email}</span>
              </a>
            </Reveal>
            <Reveal delay={160}>
              <a className="contact__link" href={profile.phoneHref}>
                <span className="contact__k">Phone</span>
                <span className="contact__v">{profile.phone}</span>
              </a>
            </Reveal>
            <Reveal delay={220}>
              <a className="contact__link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact__k">LinkedIn</span>
                <span className="contact__v">View profile</span>
              </a>
            </Reveal>
            <Reveal delay={280}>
              <div className="contact__link contact__link--static">
                <span className="contact__k">Location</span>
                <span className="contact__v">{profile.location}</span>
              </div>
            </Reveal>
          </div>

          <Reveal as="form" delay={120} className="form" onSubmit={onSubmit} noValidate={false}>
            <div className="form__row">
              <label className="field">
                <span>Name</span>
                <input name="name" value={form.name} onChange={onChange} required maxLength={100} autoComplete="name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  maxLength={150}
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="field">
              <span>Subject</span>
              <input name="subject" value={form.subject} onChange={onChange} maxLength={150} />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea name="message" rows={5} value={form.message} onChange={onChange} required maxLength={3000} />
            </label>
            <div className="form__footer">
              <button type="submit" className="btn btn--solid" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status.text && status.state !== 'sending' && (
                <p className={`form__status form__status--${status.state}`} role="status">
                  {status.text}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
