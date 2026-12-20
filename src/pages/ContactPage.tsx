import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import PageHeader from '../components/PageHeader';
import MagneticButton from '../components/MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const { profile } = useProfile();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: 'Research Collaboration',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      next.subject = 'Please select or enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 16) {
      next.message = 'Please include a brief message (at least 16 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      subject: 'Research Collaboration',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeader
        kicker="Contact"
        title="Initiate an academic conversation"
        description="Connect regarding research collaborations, invited lectures, peer review, or prospective student mentorship."
      />

      <section className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl solid-surface p-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Institutional Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-base font-medium text-blue-700 dark:text-cyan-300 hover:underline break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 p-2 rounded-lg border border-slate-300 dark:border-blue-500/25 text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/70 dark:border-white/8">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Office</p>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {profile.office}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {profile.institution} · {profile.location}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/70 dark:border-white/8">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Office Hours
                </p>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {profile.officeHours}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Scholarly Profiles &amp; Directories
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-blue-500/15 border-y border-slate-200 dark:border-blue-500/15">
                {profile.socialLinks.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 text-sm group"
                  >
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors">
                        {soc.label}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                        {soc.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl solid-surface p-7 md:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto h-12 w-12 rounded-full bg-blue-600/15 text-blue-600 dark:text-cyan-300 flex items-center justify-center">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                    Message validated and ready
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, {form.name}. This frontend template validates submissions locally;
                    connect an email endpoint (such as Resend or Formspree) when deploying to
                    Vercel to deliver messages to{' '}
                    <span className="font-mono text-slate-800 dark:text-cyan-200">
                      {profile.email}
                    </span>
                    .
                  </p>
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(
                        form.subject
                      )}&body=${encodeURIComponent(
                        `From: ${form.name} (${form.email})\n\n${form.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                    >
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                      Send a message
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      All fields are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Full Name
                      </span>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Dr. / Name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {errors.name && (
                        <span className="mt-1.5 block text-xs text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </span>
                      )}
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                        Email Address
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@institution.edu"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {errors.email && (
                        <span className="mt-1.5 block text-xs text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </span>
                      )}
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Inquiry Topic
                    </span>
                    <select
                      value={form.subject}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, subject: e.target.value }));
                        if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Keynote / Invited Lecture">Keynote / Invited Lecture</option>
                      <option value="Prospective Graduate Student">
                        Prospective Graduate Student
                      </option>
                      <option value="Peer Review / Editorial">Peer Review / Editorial</option>
                      <option value="General Academic Inquiry">General Academic Inquiry</option>
                    </select>
                    {errors.subject && (
                      <span className="mt-1.5 block text-xs text-rose-600 dark:text-rose-400">
                        {errors.subject}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Message
                    </span>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Briefly describe your inquiry, timeline, or collaboration idea..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 dark:border-blue-500/25 bg-slate-50 dark:bg-[#0B152B] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.message && (
                      <span className="mt-1.5 block text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </span>
                    )}
                  </label>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                    >
                      Send Message
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
