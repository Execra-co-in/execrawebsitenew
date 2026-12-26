import { useEffect, useRef, useState } from 'react';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN = 10;

const rules = {
  first_name: (v) => (v ? '' : 'Please enter your first name.'),
  last_name: (v) => '',
  email: (v) => {
    if (!v) return 'Please enter your email address.';
    if (!EMAIL_RE.test(v)) return 'That email does not look right. Check for a missing @ or a typo.';
    return '';
  },
  message: (v) => {
    if (!v) return 'Please tell me a bit about your project.';
    if (v.length < MESSAGE_MIN) return `A little more detail helps. Write at least ${MESSAGE_MIN} characters.`;
    return '';
  },
};

export default function ContactForm() {
  const formRef = useRef(null);
  const [btnState, setBtnState] = useState('idle');
  const [status, setStatus] = useState({ text: '', kind: null });
  const [errors, setErrors] = useState({ first_name: '', last_name: '', email: '', message: '' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    if (plan && formRef.current && formRef.current.elements.project_size) {
      formRef.current.elements.project_size.value = plan;
    }

    const handlers = [];
    document.querySelectorAll('[data-project-size]').forEach((btn) => {
      const fn = () => {
        if (formRef.current && formRef.current.elements.project_size) {
          formRef.current.elements.project_size.value = btn.dataset.projectSize;
        }
      };
      btn.addEventListener('click', fn);
      handlers.push([btn, fn]);
    });
    return () => handlers.forEach(([b, fn]) => b.removeEventListener('click', fn));
  }, []);

  const validateField = (name, value) => {
    const msg = rules[name]((value ?? '').trim());
    setErrors((prev) => ({ ...prev, [name]: msg }));
    return !msg;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (value.trim() && rules[name]) validateField(name, value);
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    if (!errors[name]) return;
    const ok = validateField(name, value);
    if (ok) {
      setStatus((prev) => (prev.kind === 'error' ? { text: '', kind: null } : prev));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const results = Object.keys(rules).map((name) => validateField(name, form.elements[name].value));
    if (results.includes(false)) {
      const firstInvalid = Object.keys(rules).find((name, idx) => !results[idx]);
      if (firstInvalid && form.elements[firstInvalid]) form.elements[firstInvalid].focus();
      setStatus({ text: 'Please fix the highlighted fields.', kind: 'error' });
      return;
    }

    setBtnState('sending');
    setStatus({ text: '', kind: null });

    const services = Array.from(form.querySelectorAll('input[name="service"]:checked'))
      .map((cb) => {
        const nameEl = cb.parentElement.querySelector('.cservice__name');
        return nameEl ? nameEl.textContent.trim() : cb.value;
      })
      .join(', ');

    const select = form.elements.project_size;
    const projectSize = select.value ? select.options[select.selectedIndex].textContent.trim() : '';

    const params = {
      first_name: form.elements.first_name.value.trim(),
      last_name: form.elements.last_name.value.trim(),
      name: [form.elements.first_name.value.trim(), form.elements.last_name.value.trim()].filter(Boolean).join(' '),
      company: form.elements.company.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      services: services || 'Not specified',
      project_size: projectSize || 'Not specified',
      to_email: 'info@execra.co.in',
    };

    const handleError = (message) => {
      setBtnState('error');
      setTimeout(() => setBtnState('idle'), 450);
      setStatus({
        text: message || 'Something went wrong sending the form — try again or email info@execra.co.in.',
        kind: 'error',
      });
    };

    fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          if (data.fields) {
            setErrors((prev) => ({ ...prev, ...data.fields }));
          }
          handleError(data.error);
          return;
        }
        setBtnState('sent');
        setStatus({ text: "Sent. I'll reply within one working day.", kind: 'success' });
        form.reset();
        form.querySelectorAll('.cservice input[name="service"]').forEach((cb) => {
          cb.disabled = false;
        });
        setTimeout(() => {
          setBtnState('idle');
        }, 3200);
      })
      .catch(() => {
        handleError('Could not reach the server — please try again or email info@execra.co.in.');
      });
  };

  return (
    <form className="cform" id="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="cform__row">
        <div className={`cfield${errors.first_name ? ' is-invalid' : ''}`}>
          <label className="cfield__label" htmlFor="cf-first">First name</label>
          <input
            id="cf-first"
            name="first_name"
            type="text"
            placeholder="First name"
            autoComplete="given-name"
            required
            aria-invalid={errors.first_name ? 'true' : 'false'}
            aria-describedby="cf-first-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
          <p className="cfield__error" id="cf-first-error">{errors.first_name}</p>
        </div>
        <div className={`cfield${errors.last_name ? ' is-invalid' : ''}`}>
          <label className="cfield__label" htmlFor="cf-last">Last name</label>
          <input
            id="cf-last"
            name="last_name"
            type="text"
            placeholder="Last name"
            autoComplete="family-name"
            aria-invalid={errors.last_name ? 'true' : 'false'}
            aria-describedby="cf-last-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
          <p className="cfield__error" id="cf-last-error">{errors.last_name}</p>
        </div>
      </div>

      <div className="cform__row">
        <div className={`cfield${errors.email ? ' is-invalid' : ''}`}>
          <label className="cfield__label" htmlFor="cf-email">Work email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby="cf-email-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
          <p className="cfield__error" id="cf-email-error">{errors.email}</p>
        </div>
        <div className="cfield">
          <label className="cfield__label" htmlFor="cf-company">Company name</label>
          <input id="cf-company" name="company" type="text" placeholder="Company name" autoComplete="organization" />
        </div>
      </div>

      <div className="cfield">
        <label className="cfield__label" htmlFor="cf-size">Project size</label>
        <span className="cfield__select">
          <select id="cf-size" name="project_size" defaultValue="">
            <option value="">Choose an engagement or plan</option>
            <option value="small">Software — Fixed-price milestone</option>
            <option value="larger">Software — Monthly squad retainer</option>
            <option value="unknown">Software — Time &amp; materials / Custom</option>
            <option value="dm-starter">Digital Marketing — Starter (₹9,999/mo)</option>
            <option value="dm-growth">Digital Marketing — Growth (₹19,999/mo)</option>
            <option value="dm-premium">Digital Marketing — Premium (₹34,999/mo)</option>
          </select>
        </span>
      </div>

      <div className={`cfield${errors.message ? ' is-invalid' : ''}`}>
        <label className="cfield__label" htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          placeholder="Tell me a bit about your project…"
          required
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby="cf-message-error"
          onBlur={handleBlur}
          onInput={handleInput}
        />
        <p className="cfield__error" id="cf-message-error">{errors.message}</p>
      </div>

      <fieldset className="cservice">
        <legend className="cservice__legend">
          What services do you need? <span className="cservice__hint">(select all that apply)</span>
        </legend>
        <div className="cservice__grid cservice__grid--4">
          <label className="cservice__card">
            <input type="checkbox" name="service" value="ux-design" />
            <span className="cservice__name">Product &amp; UX Design</span>
            <span className="cservice__desc">Research-led flows and design systems.</span>
          </label>
          <label className="cservice__card">
            <input type="checkbox" name="service" value="web-development" />
            <span className="cservice__name">Software, AI &amp; Cloud</span>
            <span className="cservice__desc">Custom platforms, AI agents, and DevOps.</span>
          </label>
          <label className="cservice__card">
            <input type="checkbox" name="service" value="digital-marketing" />
            <span className="cservice__name">Digital Marketing</span>
            <span className="cservice__desc">Social media, reels, Meta ads &amp; growth.</span>
          </label>
          <label className="cservice__card">
            <input type="checkbox" name="service" value="not-sure" />
            <span className="cservice__name">Not sure yet</span>
            <span className="cservice__desc">Help us scope the right architecture.</span>
          </label>
        </div>
      </fieldset>

      <div className="cform__foot">
        <button
          type="submit"
          className={`btn cform__submit${btnState === 'sending' ? ' is-sending' : ''}${btnState === 'sent' ? ' is-sent' : ''}${btnState === 'error' ? ' is-error' : ''}`}
          data-variant="primary"
          disabled={btnState === 'sending' || btnState === 'sent'}
        >
          <span className="btn__copy cform__labels">
            <span className="btn__label cform__submit-label">Send message</span>
            <span className="btn__label cform__state cform__state--sending" aria-hidden="true">Sending<i>.</i><i>.</i><i>.</i></span>
            <span className="btn__label cform__state cform__state--sent" aria-hidden="true">Message sent</span>
          </span>
          <span className="btn__reveal" aria-hidden="true">
            <span className="btn__copy"><span className="btn__label">Send message</span></span>
          </span>
          <span className="btn__arrow" aria-hidden="true">
            <svg className="cform__icon cform__icon--arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
            <svg className="cform__icon cform__icon--spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeOpacity=".2" strokeWidth="2.2" />
              <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <svg className="cform__icon cform__icon--check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3.5 8.4l2.9 2.9 6.1-6.6" />
            </svg>
          </span>
        </button>
        <p
          className={`cform__status${status.kind === 'success' ? ' is-success' : ''}${status.kind === 'error' ? ' is-error' : ''}`}
          role="status"
          aria-live="polite"
        >
          {status.text}
        </p>
      </div>
    </form>
  );
}
