import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CircleCheck,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';
import { company, productOptions, whatsappLink } from '../data/content';

type FormState = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  details: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const emptyForm: FormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  product: '',
  details: '',
};

function validateForm(data: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.product) errors.product = 'Please select a product or service.';
  if (!data.details.trim()) errors.details = 'Please describe your requirement.';
  return errors;
}

function buildEnquiryBody(data: FormState) {
  return [
    `Full Name: ${data.fullName.trim()}`,
    `Company Name: ${data.company.trim() || 'Not provided'}`,
    `Email: ${data.email.trim()}`,
    `Phone / WhatsApp: ${data.phone.trim() || 'Not provided'}`,
    `Product / Service: ${data.product}`,
    '',
    'Requirement Details:',
    data.details.trim(),
  ].join('\n');
}

export default function Contact() {
  usePageMeta(
    'Contact',
    'Contact Mirai Life Sciences Private Limited for API intermediate manufacturing, pharmaceutical products, sourcing requirements and business enquiries. Phone +91 93969 25153.',
  );

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') ?? '';
  const initialProduct = productOptions.includes(productParam) ? productParam : '';

  const [form, setForm] = useState<FormState>({ ...emptyForm, product: initialProduct });
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState<'email' | 'whatsapp' | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (productParam && productOptions.includes(productParam)) {
      setForm((previous) => ({ ...previous, product: productParam }));
    }
  }, [productParam]);

  const focusFirstError = (nextErrors: FormErrors) => {
    const firstField = Object.keys(nextErrors)[0];
    if (!firstField) return;
    const field = formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`);
    field?.focus();
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const field = name as keyof FormState;
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    if (notice) setNotice(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice(null);
      focusFirstError(nextErrors);
      return;
    }

    const subject = `Enquiry — ${form.product} — ${form.fullName.trim()}`;
    const body = [
      'Hello Mirai Life Sciences,',
      '',
      buildEnquiryBody(form),
      '',
      'Sent from the Mirai Life Sciences website enquiry form.',
    ].join('\n');
    setNotice('email');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleWhatsApp = () => {
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice(null);
      focusFirstError(nextErrors);
      return;
    }
    const text = [
      'Hello Mirai Life Sciences,',
      '',
      buildEnquiryBody(form),
      '',
      'Sent from the Mirai Life Sciences website enquiry form.',
    ].join('\n');
    setNotice('whatsapp');
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero__pattern" aria-hidden="true" />
        <div className="container contact-hero__grid">
          <Reveal className="contact-hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              CONTACT
            </p>
            <h1 className="display contact-hero__title">
              Get in Touch with <em>Mirai Life Sciences.</em>
            </h1>
            <p className="contact-hero__lead">
              For enquiries about API intermediate manufacturing, pharmaceutical products,
              sourcing requirements or business collaboration, contact our team.
            </p>

            <div className="contact-hero__quick">
              <a href={`tel:${company.phoneHref}`} className="quick-card">
                <span className="quick-card__icon" aria-hidden="true">
                  <Phone size={19} strokeWidth={1.6} />
                </span>
                <span className="quick-card__text">
                  <small>CALL US</small>
                  <strong>{company.phoneDisplay}</strong>
                </span>
                <ArrowUpRight className="quick-card__arrow" size={19} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a href={`mailto:${company.email}`} className="quick-card">
                <span className="quick-card__icon" aria-hidden="true">
                  <Mail size={19} strokeWidth={1.6} />
                </span>
                <span className="quick-card__text">
                  <small>EMAIL US</small>
                  <strong>{company.email}</strong>
                </span>
                <ArrowUpRight className="quick-card__arrow" size={19} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={whatsappLink('Hello Mirai Life Sciences, I would like to make an enquiry.')}
                target="_blank"
                rel="noreferrer"
                className="quick-card quick-card--teal"
              >
                <span className="quick-card__icon" aria-hidden="true">
                  <MessageCircle size={19} strokeWidth={1.6} />
                </span>
                <span className="quick-card__text">
                  <small>WHATSAPP</small>
                  <strong>Chat with our team</strong>
                </span>
                <ArrowUpRight className="quick-card__arrow" size={19} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-hero__visual" delay={130}>
            <div className="contact-hero__shape" aria-hidden="true" />
            <div className="contact-hero__gold" aria-hidden="true" />
            <figure>
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of a stainless-steel reactor assembly with valves and pipework"
              />
            </figure>
            <div className="contact-hero__director">
              <small>MANAGING DIRECTOR</small>
              <strong>{company.md}</strong>
              <span>{company.name}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section contact-main" id="enquiry">
        <div className="container contact-main__grid">
          <Reveal className="contact-details">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              COMPANY DETAILS
            </p>
            <h2 className="display section-title">
              Let’s talk about <em>your requirement.</em>
            </h2>
            <p className="contact-details__lead">
              Share the product, specification, quantity or documentation requirement. Our team
              will review it and respond through the contact route you prefer.
            </p>

            <ul className="contact-list">
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <MapPin size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <small>ADDRESS</small>
                  <address>
                    {company.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                  <a
                    href={company.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    OPEN IN GOOGLE MAPS
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <Phone size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <small>PHONE</small>
                  <a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a>
                  <span className="contact-list__sub">Click to call</span>
                </div>
              </li>
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <Mail size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <small>EMAIL</small>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                  <a href={`mailto:${company.altEmail}`}>{company.altEmail}</a>
                </div>
              </li>
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <MessageCircle size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <small>WHATSAPP</small>
                  <a
                    href={whatsappLink('Hello Mirai Life Sciences, I would like to make an enquiry.')}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {company.phoneDisplay}
                  </a>
                  <span className="contact-list__sub">Click to chat on WhatsApp</span>
                </div>
              </li>
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <Globe size={19} strokeWidth={1.5} />
                </span>
                <div>
                  <small>WEBSITE</small>
                  <a href={company.websiteHref} target="_blank" rel="noreferrer">
                    {company.website}
                  </a>
                </div>
              </li>
            </ul>

            <div className="contact-details__md">
              <small>MANAGING DIRECTOR</small>
              <strong>{company.md}</strong>
              <span>{company.name}</span>
            </div>
          </Reveal>

          <Reveal className="enquiry-card" delay={140}>
            <div className="enquiry-card__head">
              <p className="eyebrow">
                <span className="eyebrow__line" />
                ENQUIRY FORM
              </p>
              <h2 className="display">
                Send an <em>enquiry.</em>
              </h2>
              <p>Fields marked * are required.</p>
            </div>

            <form ref={formRef} className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="fullName">
                    Full Name <span aria-hidden="true">*</span>
                    <span className="sr-only"> (required)</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  />
                  {errors.fullName ? (
                    <p className="field__error" id="fullName-error">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="companyName">Company Name</label>
                  <input
                    id="companyName"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    autoComplete="organization"
                    placeholder="Company name"
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">
                    Email <span aria-hidden="true">*</span>
                    <span className="sr-only"> (required)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="name@company.com"
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email ? (
                    <p className="field__error" id="email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91"
                  />
                </div>

                <div className="field field--full">
                  <label htmlFor="product">
                    Product / Service <span aria-hidden="true">*</span>
                    <span className="sr-only"> (required)</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="product"
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={Boolean(errors.product)}
                      aria-describedby={errors.product ? 'product-error' : undefined}
                    >
                      <option value="" disabled>
                        Select a product or service
                      </option>
                      {productOptions.map((option) => (
                        <option value={option} key={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.product ? (
                    <p className="field__error" id="product-error">
                      {errors.product}
                    </p>
                  ) : null}
                </div>

                <div className="field field--full">
                  <label htmlFor="details">
                    Requirement Details <span aria-hidden="true">*</span>
                    <span className="sr-only"> (required)</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Share the product, specification, quantity, destination or other requirement details."
                    aria-required="true"
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'details-error' : undefined}
                  />
                  {errors.details ? (
                    <p className="field__error" id="details-error">
                      {errors.details}
                    </p>
                  ) : null}
                </div>
              </div>

              {notice ? (
                <div className="form-notice" role="status" aria-live="polite">
                  <CircleCheck size={20} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    {notice === 'email' ? (
                      <>
                        <strong>Your email app is opening.</strong>
                        <p>
                          The enquiry has been prepared for {company.email}. If nothing opens,
                          send it directly to that address.
                        </p>
                      </>
                    ) : (
                      <>
                        <strong>WhatsApp is opening with your enquiry.</strong>
                        <p>
                          Send the prepared message to {company.phoneDisplay}. If it does not
                          open, use the WhatsApp link on this page.
                        </p>
                      </>
                    )}
                  </div>
                </div>
              ) : null}

              <div className="enquiry-form__actions">
                <button type="submit" className="btn btn--primary form-submit">
                  <span>SUBMIT ENQUIRY</span>
                  <Send size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-dark form-whatsapp"
                  onClick={handleWhatsApp}
                >
                  <span>SEND VIA WHATSAPP</span>
                  <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>

              <p className="form-privacy">
                <ShieldCheck size={14} strokeWidth={1.6} aria-hidden="true" />
                Your details are used only to respond to this enquiry.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
