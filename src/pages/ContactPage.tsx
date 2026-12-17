import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function formatPhoneTargets(rawNumber: string) {
  const trimmed = rawNumber.trim();
  const digitsOnly = trimmed.replace(/[^0-9]/g, '');
  // Convert local Pakistani mobile format 03XXXXXXXXX -> 923XXXXXXXXX
  const intlDigits =
    digitsOnly.length === 11 && digitsOnly.startsWith('0')
      ? `92${digitsOnly.slice(1)}`
      : digitsOnly;

  return {
    display: trimmed || '03059453014',
    telHref: intlDigits ? `tel:+${intlDigits}` : 'tel:+923059453014',
    whatsappHref: intlDigits
      ? `https://wa.me/${intlDigits}?text=${encodeURIComponent(
          'Hi Daily Finds Hub, I have a question about a curated product.'
        )}`
      : 'https://wa.me/923059453014',
  };
}

export function ContactPage() {
  const { catalog, submitContact } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const phoneTargets = formatPhoneTargets(catalog.settings.whatsappNumber);
  const websiteUrl =
    catalog.settings.websiteUrl ||
    (typeof window !== 'undefined' ? window.location.origin : '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const res = await submitContact({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
    });
    if (res.ok) {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#EA580C]">Get in Touch</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F1D36]">
              Contact Daily Finds Hub
            </h1>
            <p className="text-base text-[#0F1D36]/75 leading-relaxed">
              Have a question about a featured item, spotted a broken retailer link, or want to suggest an everyday essential? Reach us by form, email, call, or WhatsApp.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#0F1D36]/8 shadow-[0_6px_24px_-6px_rgba(15,29,54,0.06)] space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] flex items-center justify-center shrink-0 border border-[#0F1D36]/8">
                <Globe className="w-5 h-5 text-[#0F1D36]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#0F1D36]">Official Website</h2>
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#EA580C] hover:text-[#C2410C] underline underline-offset-2 transition-colors break-all"
                >
                  {websiteUrl.replace(/^https?:\/\//, '')}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#0F1D36]/8 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] flex items-center justify-center shrink-0 border border-[#0F1D36]/8">
                <Mail className="w-5 h-5 text-[#0F1D36]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#0F1D36]">Email</h2>
                <a
                  href={`mailto:${catalog.settings.contactEmail}`}
                  className="text-sm text-[#0F1D36]/75 hover:text-[#EA580C] transition-colors break-all"
                >
                  {catalog.settings.contactEmail}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#0F1D36]/8 space-y-3">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-200/70">
                  <Phone className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#0F1D36]">Call &amp; WhatsApp</h2>
                  <p className="text-sm font-medium text-[#0F1D36]/80 mt-0.5 tabular-nums">
                    {phoneTargets.display}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={phoneTargets.telHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F1D36] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={phoneTargets.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#0F1D36]/8 shadow-[0_10px_30px_-10px_rgba(15,29,54,0.08)]">
          <h2 className="font-display text-2xl font-bold text-[#0F1D36] mb-6">
            Send a Message
          </h2>

          {submitted && (
            <div
              role="status"
              className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Message received!</p>
                <p className="text-emerald-700 mt-0.5">
                  Thank you for reaching out. Your message has been saved and our team will reply soon.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0F1D36] mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0F1D36] mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#0F1D36] mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Product question, link update, or feedback"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0F1D36] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0F1D36]/15 text-sm text-[#0F1D36] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
