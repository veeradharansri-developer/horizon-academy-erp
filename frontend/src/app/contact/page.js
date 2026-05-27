'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { apiFetch } from '../../utils/api';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await apiFetch('/academic/inquiries', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      if (res.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(res.message || 'Failed to send inquiry.');
      }
    } catch (err) {
      setError(err.message || 'Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent_40%)]"></div>
        <div className="mx-auto max-w-4xl relative z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Contact Us</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Get in touch with Horizon Academy coordinators, ask syllabus queries, or schedule a campus walk.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Info Column */}
        <section className="md:col-span-5 space-y-8">
          
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Get In Touch</h2>
            <p className="text-sm leading-relaxed text-muted-text">
              Have a question about standard curricula, admissions eligibility, fees, or dashboards? Send us an inquiry.
            </p>
          </div>

          <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-800 dark:text-white">Address</strong>
                <span className="text-muted-text">12, Knowledge Park, Sector-62, Noida, UP - 201301</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-800 dark:text-white">Telephone</strong>
                <span className="text-muted-text">+91 120 4567890</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-800 dark:text-white">Email Address</strong>
                <span className="text-muted-text">info@horizonacademy.edu</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-800 dark:text-white">Working Hours</strong>
                <span className="text-muted-text">Monday - Saturday: 8:00 AM - 3:00 PM</span>
              </div>
            </div>
          </div>

        </section>

        {/* Inquiry Form */}
        <section className="md:col-span-7 bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Send An Inquiry</h3>
          
          {submitted ? (
            <div className="bg-success/10 border border-success/30 rounded-xl p-6 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="h-10 w-10 text-success mx-auto" />
              <h4 className="font-bold text-slate-800 dark:text-white">Message Sent Successfully!</h4>
              <p className="text-xs text-muted-text">
                Thank you for contacting us. We have received your query. Our admin team will revert to your email shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="inline-flex rounded-lg bg-primary text-white text-xs font-semibold px-4 py-2 hover:bg-accent transition-all cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@gmail.com"
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Admission Query"
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5">Message / Inquiry</label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your query in detail..."
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary resize-none"
                ></textarea>
              </div>

              {error && (
                <div className="text-xs text-danger font-semibold bg-danger/10 border border-danger/20 p-3 rounded-lg">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md shadow-primary/10 hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                {loading ? 'Sending Message...' : 'Send Message'}
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          )}
        </section>

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
