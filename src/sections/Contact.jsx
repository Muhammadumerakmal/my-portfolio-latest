import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Link2, MapPin, Send, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react';
import { track } from '@vercel/analytics';
import { personalInfo, contactMeta } from '../data/portfolioData';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    _gotcha: '', // honeypot — real users leave this empty
  });

  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setFormStatus({ type: 'error', message: 'Please enter your name' });
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address' });
      return false;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setFormStatus({ type: 'error', message: 'Please enter a message (at least 10 characters)' });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormStatus({ type: '', message: '' });

    if (!validateForm()) {
      return;
    }

    // Honeypot tripped: a bot filled the hidden field. Pretend success and
    // send nothing, so we neither spam the inbox nor tip off the bot.
    if (formData._gotcha) {
      setFormStatus({ type: 'success', message: "Message sent! I'll get back to you soon." });
      setFormData({ name: '', email: '', message: '', _gotcha: '' });
      return;
    }

    // No Formspree ID configured: don't pretend to send — point to a direct
    // channel instead.
    if (!contactMeta.formspreeId) {
      setFormStatus({
        type: 'info',
        message: `Thanks, ${formData.name || 'there'}! This form isn't connected yet — please email me directly at ${personalInfo.email} or connect on LinkedIn, and I'll get right back to you.`,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${contactMeta.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        track('contact_submit');
        setFormStatus({ type: 'success', message: "Message sent! I'll get back to you soon." });
        setFormData({ name: '', email: '', message: '', _gotcha: '' });
      } else {
        setFormStatus({
          type: 'error',
          message: `Something went wrong. Please email me directly at ${personalInfo.email}.`,
        });
      }
    } catch {
      setFormStatus({
        type: 'error',
        message: `Network error. Please email me directly at ${personalInfo.email}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-32 px-6 md:px-12 bg-surface/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="09"
          badge={contactMeta.badge}
          icon={Mail}
          title={contactMeta.title}
          titleAccent={contactMeta.titleAccent}
          subtitle={contactMeta.subtitle}
        />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 min-w-0"
          >
            <Card className="p-6 sm:p-8" glow>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-surface/50 border border-foreground/5 hover:border-primary/20 transition-all group">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-start gap-4 min-w-0 flex-1"
                  >
                    <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 group-hover:scale-110 transition-transform">
                      <Mail className="text-primary" size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-muted mb-1">Email</p>
                      <p className="font-medium break-words group-hover:text-primary transition-colors">
                        {personalInfo.email}
                      </p>
                    </div>
                  </a>
                  <motion.button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                    title={copied ? 'Copied!' : 'Copy email'}
                    whileTap={{ scale: 0.9 }}
                    className="shrink-0 p-2.5 rounded-lg bg-surface border border-foreground/10 text-muted hover:text-primary hover:border-primary/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {copied ? <Check size={18} className="text-primary" /> : <Copy size={18} />}
                  </motion.button>
                </div>

                <motion.a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-surface/50 border border-foreground/5 hover:border-primary/20 transition-all group"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 group-hover:scale-110 transition-transform">
                    <Link2 className="text-primary" size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted mb-1">LinkedIn</p>
                    <p className="font-medium break-words">{personalInfo.linkedin}</p>
                  </div>
                </motion.a>

                <motion.div
                  className="flex items-start gap-4 p-4 rounded-xl bg-surface/50 border border-foreground/5"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted mb-1">Location</p>
                    <p className="font-medium break-words">{personalInfo.location}</p>
                  </div>
                </motion.div>
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-4">Available For</h3>
              <div className="space-y-3">
                {contactMeta.availableFor.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-muted">{item}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <Card className="p-6 sm:p-8" glow>
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot: hidden from real users, catches bots. */}
                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-foreground/10 focus:border-primary/50 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={254}
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-foreground/10 focus:border-primary/50 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={5000}
                    rows="6"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-foreground/10 focus:border-primary/50 focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {formStatus.message && (
                  <motion.div
                    role={formStatus.type === 'error' ? 'alert' : 'status'}
                    aria-live={formStatus.type === 'error' ? 'assertive' : 'polite'}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center gap-2 p-4 rounded-xl ${
                      formStatus.type === 'success'
                        ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                        : formStatus.type === 'info'
                        ? 'bg-primary/10 border border-primary/20 text-primary'
                        : 'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}
                  >
                    {formStatus.type === 'success' ? (
                      <motion.span
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                        className="inline-flex"
                      >
                        <CheckCircle size={20} />
                      </motion.span>
                    ) : formStatus.type === 'info' ? (
                      <Mail size={20} />
                    ) : (
                      <AlertCircle size={20} />
                    )}
                    <span className="text-sm">{formStatus.message}</span>
                  </motion.div>
                )}

                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send size={18} />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
