import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useInView } from '../hooks/useIntersectionObserver';
import { supabase } from '../lib/supabase';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+61 408 299 796', href: 'tel:+61408299796' },
  { icon: Mail, label: 'Email', value: 'info@soule.life', href: 'mailto:info@soule.life' },
  { icon: MapPin, label: 'Location', value: 'Australia & International', href: null },
  { icon: Clock, label: 'Support Hours', value: '24/7 Monitoring & Support', href: null },
];

const projectTypes = [
  'Multi Residential Development',
  'Commercial Building',
  'Hospitality / Hotel',
  'Defence / Government',
  'Transport Infrastructure',
  'Other',
];

export default function Contact() {
  const hero = useInView(0);
  const formSection = useInView();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('submitting');
    try {
      const { error } = await supabase.from('contact_enquiries').insert({
        name: form.name,
        email: form.email,
        phone: form.phone || null,
        company: form.company || null,
        project_type: form.projectType || null,
        message: form.message,
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', email: '', phone: '', company: '', projectType: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-sage-900 overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-40"></div>
        <div className="absolute top-1/3 right-20 w-64 h-64 bg-blush/5 rounded-full blur-3xl pointer-events-none"></div>

        <div ref={hero.ref} className="relative z-10 max-w-7xl mx-auto px-6">
          <div className={hero.inView ? 'animate-fade-in-up' : 'opacity-0-init'}>
            <p className="text-mid-sage text-xs font-bold tracking-[0.3em] uppercase mb-4">Reach Out</p>
            <h1 className="text-5xl md:text-6xl font-black text-cream leading-tight mb-6">
              Let us Start a<br />
              <span className="gradient-text">Conversation</span>
            </h1>
            <p className="text-sage-400 text-lg leading-relaxed max-w-2xl">
              Whether you have a project in mind or simply want to learn more about SOULE's solutions, we would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-pale-sage/20">
        <div ref={formSection.ref} className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Sidebar */}
            <div className={`lg:col-span-2 ${formSection.inView ? 'animate-slide-in-left' : 'opacity-0-init'}`}>
              <h2 className="text-2xl font-black text-sage-800 mb-2 line-accent">Get In Touch</h2>
              <p className="text-sage-500 text-sm leading-relaxed mt-5 mb-8">
                Our team is ready to assist with your project. Reach out and we will respond promptly to discuss how SOULE can help bring your vision to life.
              </p>

              <div className="space-y-5 mb-10">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-pale-sage border border-mid-sage/20 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-deep-sage" />
                    </div>
                    <div>
                      <div className="text-sage-400 text-xs tracking-wider uppercase mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-sage-800 font-semibold text-sm hover:text-deep-sage transition-colors duration-200">
                          {value}
                        </a>
                      ) : (
                        <span className="text-sage-800 font-semibold text-sm">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"
                  alt="Office"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/80 to-sage-900/20"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-cream font-bold text-sm">SOULE Worldwide</div>
                  <div className="text-sage-300 text-xs">Australia · Singapore · Europe · Asia</div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className={`lg:col-span-3 ${formSection.inView ? 'animate-slide-in-right' : 'opacity-0-init'}`}>
              <div className="bg-cream rounded-2xl shadow-sm border border-pale-sage/80 p-8 md:p-10">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-pale-sage border border-mid-sage/30 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 size={30} className="text-deep-sage" />
                    </div>
                    <h3 className="text-sage-900 font-black text-2xl mb-3">Message Sent!</h3>
                    <p className="text-sage-500 leading-relaxed max-w-sm mx-auto">
                      Thank you for reaching out. A member of the SOULE team will be in touch shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-8 px-6 py-3 bg-deep-sage hover:bg-sage-500 text-cream font-semibold tracking-wider uppercase text-sm rounded-lg transition-all duration-300"
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-black text-sage-900 mb-1">Send Us a Message</h2>
                    <p className="text-sage-400 text-sm mb-8">Fill out the form below and we will get back to you promptly.</p>

                    {status === 'error' && (
                      <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
                        <AlertCircle size={16} className="text-red-500 shrink-0" />
                        <p className="text-red-600 text-sm">{errorMessage}</p>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">
                            Full Name <span className="text-deep-sage">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="John Smith"
                            className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm placeholder-sage-300 bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200"
                          />
                        </div>
                        <div>
                          <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">
                            Email Address <span className="text-deep-sage">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="john@company.com"
                            className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm placeholder-sage-300 bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+61 400 000 000"
                            className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm placeholder-sage-300 bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200"
                          />
                        </div>
                        <div>
                          <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">Company / Organisation</label>
                          <input
                            type="text"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Your Company"
                            className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm placeholder-sage-300 bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">Project Type</label>
                        <select
                          name="projectType"
                          value={form.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200"
                        >
                          <option value="">Select project type...</option>
                          {projectTypes.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sage-700 text-xs font-bold tracking-wider uppercase mb-2">
                          Message <span className="text-deep-sage">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Tell us about your project and requirements..."
                          className="w-full px-4 py-3 border border-pale-sage rounded-xl text-sage-800 text-sm placeholder-sage-300 bg-cream focus:outline-none focus:border-deep-sage focus:ring-2 focus:ring-deep-sage/15 transition-all duration-200 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting' || !form.name || !form.email || !form.message}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-deep-sage hover:bg-sage-500 disabled:opacity-50 disabled:cursor-not-allowed text-cream font-bold tracking-wider uppercase text-sm rounded-xl transition-all duration-300 shadow-lg shadow-sage-800/20 hover:-translate-y-0.5"
                      >
                        {status === 'submitting' ? (
                          <>
                            <div className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full animate-spin"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
