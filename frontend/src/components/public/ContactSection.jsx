import { useState } from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import Button from '../ui/Button';
import { useToast } from '../ui/Toast';
import { getErrorMessage, sendContactMessage } from '../../api/portfolioApi';

const EMPTY = { senderName: '', senderEmail: '', subject: '', messageBody: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.senderName.trim()) errors.senderName = 'Please enter your name.';
  if (!EMAIL_RE.test(values.senderEmail.trim())) errors.senderEmail = 'Please enter a valid email.';
  if (!values.subject.trim()) errors.subject = 'Please add a subject.';
  if (values.messageBody.trim().length < 10) errors.messageBody = 'Message should be at least 10 characters.';
  return errors;
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-wider text-muted">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-danger">{error}</span>}
    </label>
  );
}

const inputClass =
  'mt-2 w-full border-0 border-b border-border bg-transparent py-2.5 text-content placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-0';

export default function ContactSection({ profile }) {
  const toast = useToast();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      await sendContactMessage({
        senderName: values.senderName.trim(),
        senderEmail: values.senderEmail.trim(),
        subject: values.subject.trim(),
        messageBody: values.messageBody.trim(),
      });
      toast.success('Message sent. Thank you — I will get back to you soon.');
      setValues(EMPTY);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const links = [
    profile.email && { href: `mailto:${profile.email}`, label: profile.email, icon: Mail },
    profile.gitHubUrl && { href: profile.gitHubUrl, label: 'GitHub', icon: GithubIcon },
    profile.linkedInUrl && { href: profile.linkedInUrl, label: 'LinkedIn', icon: LinkedinIcon },
  ].filter(Boolean);

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionHeading eyebrow="Contact" title="Let's work together" />

      <div className="grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-lg leading-relaxed text-muted">
            Have a project, an opportunity, or just want to say hello? Send a message or reach out directly.
          </p>
          <ul className="mt-8 space-y-4">
            {links.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-content transition-colors hover:text-accent"
                >
                  <Icon className="h-4 w-4 text-accent" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <Field label="Name" error={errors.senderName}>
                <input type="text" value={values.senderName} onChange={update('senderName')} maxLength={150} autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Email" error={errors.senderEmail}>
                <input type="email" value={values.senderEmail} onChange={update('senderEmail')} maxLength={256} autoComplete="email" className={inputClass} />
              </Field>
            </div>
            <Field label="Subject" error={errors.subject}>
              <input type="text" value={values.subject} onChange={update('subject')} maxLength={200} className={inputClass} />
            </Field>
            <Field label="Message" error={errors.messageBody}>
              <textarea rows={5} value={values.messageBody} onChange={update('messageBody')} maxLength={4000} className={`${inputClass} resize-none`} />
            </Field>
            <Button type="submit" size="lg" isLoading={submitting}>
              Send message
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
