import { useState } from 'react';
import { Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import Spinner from '../ui/Spinner';
import { Glow } from '../ui/Decorations';
import { useToast } from '../ui/Toast';
import { getErrorMessage, sendContactMessage } from '../../api/portfolioApi';
import { CONTACT_FALLBACK } from '../../data/resumeHighlights';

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
      <span className="font-mono text-xs uppercase tracking-widest text-[#B8C0CC]">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1.5 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

const inputClass =
  'mt-2 w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-[#B8C0CC]/40 transition-colors focus:border-[#38B6FF] focus:outline-none focus:ring-0';

function InfoColumn({ icon: Icon, title, children }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Icon className="h-11 w-11 text-[#38B6FF]" strokeWidth={1.25} />
      <h3 className="mt-4 font-heading text-base font-bold text-white">{title}</h3>
      <div className="mt-2 space-y-1 break-words text-sm text-[#B8C0CC]">{children}</div>
    </div>
  );
}

const linkClass = 'transition-colors hover:text-[#38B6FF]';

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

  const portfolioHost = typeof window !== 'undefined' ? window.location.host : '';
  const email = profile.email?.trim() || CONTACT_FALLBACK.email;
  const location = profile.location?.trim() || CONTACT_FALLBACK.location;
  const gitHubUrl = profile.gitHubUrl?.trim() || CONTACT_FALLBACK.gitHubUrl;
  const linkedInUrl = profile.linkedInUrl?.trim() || CONTACT_FALLBACK.linkedInUrl;

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden pb-16 pt-20 sm:pt-28">
      {/* Soft cyan / purple top glow */}
      <Glow color="cyan" className="left-[12%] top-[-12%] h-[260px] w-[260px] opacity-45 sm:h-[380px] sm:w-[380px]" />
      <Glow color="purple" className="right-[10%] top-[-10%] h-[260px] w-[260px] opacity-45 sm:h-[380px] sm:w-[380px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            Get In Touch
          </h2>
          <p className="mt-3 font-mono text-xs italic text-[#38B6FF] sm:text-sm">Let&apos;s Work Together</p>
        </Reveal>

        <Reveal delay={0.05} className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <InfoColumn icon={Phone} title="Phone & Mobile">
            <p>
              <a href={CONTACT_FALLBACK.phoneHref} className={linkClass}>
                {CONTACT_FALLBACK.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${email}`} className={linkClass}>
                Call or email anytime
              </a>
            </p>
          </InfoColumn>

          <InfoColumn icon={Mail} title="Email & Portfolio">
            <p>
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            </p>
            {portfolioHost && <p>{portfolioHost}</p>}
          </InfoColumn>

          <InfoColumn icon={MapPin} title="Location">
            <p>{location}</p>
            {profile.isAvailable && <p className="text-[#38B6FF]">Open to opportunities</p>}
          </InfoColumn>

          <InfoColumn icon={Share2} title="Social Media">
            <p>
              <a
                href={gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <GithubIcon className="h-4 w-4 text-[#38B6FF]" /> GitHub
              </a>
            </p>
            <p>
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <LinkedinIcon className="h-4 w-4 text-[#38B6FF]" /> LinkedIn
              </a>
            </p>
          </InfoColumn>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-16 max-w-2xl">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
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
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#38B6FF] px-8 text-sm font-bold text-[#07090D] transition-colors hover:bg-[#6CCBFF] disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
            >
              {submitting && <Spinner size="sm" className="text-current" />}
              Send Message
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
