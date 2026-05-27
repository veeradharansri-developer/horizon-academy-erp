'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { apiFetch } from '../../utils/api';
import { FileText, DollarSign, Send, CheckCircle2 } from 'lucide-react';

export default function Admissions() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    appliedClass: '1st Standard',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const classesList = [
    '1st Standard', '2nd Standard', '3rd Standard', '4th Standard', '5th Standard',
    '6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard'
  ];

  const feeStructures = [
    { level: 'Standards 1st to 5th', tuition: '₹12,000 / Term', labs: '₹2,000 / Term', sports: '₹1,000 / Term' },
    { level: 'Standards 6th to 8th', tuition: '₹15,000 / Term', labs: '₹3,000 / Term', sports: '₹1,500 / Term' },
    { level: 'Standards 9th and 10th', tuition: '₹18,000 / Term', labs: '₹4,500 / Term', sports: '₹2,000 / Term' },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await apiFetch('/academic/admissions/apply', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      if (res.success) {
        setSuccess(res.data);
        setFormData({
          studentName: '',
          parentName: '',
          email: '',
          phone: '',
          appliedClass: '1st Standard',
        });
      } else {
        setError(res.message || 'Submission failed');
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
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Admissions 2026</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Apply online for enrollment in classes 1st to 10th standard. Review terms, tuition structure, and fill the registry below.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <main className="flex-1 mx-auto max-w-6xl w-full px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Guidelines and Fee Tables */}
        <section className="lg:col-span-6 space-y-8">
          
          {/* Fee Structure */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Fee Structure (Per Term)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border-color bg-card-bg shadow-sm">
              <table className="min-w-full divide-y divide-border-color text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-semibold">
                  <tr>
                    <th className="px-4 py-3">Grade Bracket</th>
                    <th className="px-4 py-3">Tuition</th>
                    <th className="px-4 py-3">Lab Fee</th>
                    <th className="px-4 py-3">Sports/Misc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                  {feeStructures.map((f, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50">
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{f.level}</td>
                      <td className="px-4 py-3">{f.tuition}</td>
                      <td className="px-4 py-3">{f.labs}</td>
                      <td className="px-4 py-3">{f.sports}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[10px] text-muted-text italic">
              * A school term covers 6 calendar months. Tuition fees are billed twice a year.
            </p>
          </div>

          {/* Guidelines */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Enrollment Guidelines
            </h2>
            <ol className="space-y-3 list-decimal list-inside text-sm text-muted-text">
              <li>Fill out and submit the online application form on this portal.</li>
              <li>You will receive an Application Reference ID (e.g. ADM003).</li>
              <li>Our administration office will contact you for a brief interaction and document verification.</li>
              <li>Required records upon meeting: Birth Certificate, previous school Transfer Certificate (TC), and Parent ID.</li>
            </ol>
          </div>

        </section>

        {/* Online Admission Application Form */}
        <section className="lg:col-span-6 bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/30 rounded-2xl p-8 shadow-lg shadow-primary/5">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
            Online Registration Form
          </h2>

          {success ? (
            <div className="rounded-xl bg-success/10 border border-success/30 p-6 text-center space-y-4 animate-fade-in">
              <CheckCircle2 className="h-12 w-12 text-success mx-auto" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Application Received!</h3>
              <p className="text-xs text-muted-text">
                Your application for <strong>{success.studentName}</strong> has been logged under ID: <strong className="text-primary">{success.id}</strong>.
              </p>
              <p className="text-xs text-muted-text">
                We have registered your contact details ({success.email} / {success.phone}). Our coordinator will call you shortly.
              </p>
              <button
                onClick={() => setSuccess(null)}
                className="inline-flex rounded-xl bg-primary text-white text-xs font-semibold px-4 py-2 hover:bg-accent transition-all"
              >
                Submit Another Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Student Full Name
                </label>
                <input
                  type="text"
                  name="studentName"
                  required
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="e.g. Amit Kumar"
                  className="w-full rounded-xl border border-primary/20 dark:border-primary/30 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-slate-850 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Parent/Guardian Name
                </label>
                <input
                  type="text"
                  name="parentName"
                  required
                  value={formData.parentName}
                  onChange={handleChange}
                  placeholder="e.g. Mr. Rajesh Kumar"
                  className="w-full rounded-xl border border-primary/20 dark:border-primary/30 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-slate-850 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Parent Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="parent@gmail.com"
                    className="w-full rounded-xl border border-primary/20 dark:border-primary/30 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-slate-850 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-xl border border-primary/20 dark:border-primary/30 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-slate-850 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Standard Applied For
                </label>
                <select
                  name="appliedClass"
                  value={formData.appliedClass}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-primary/20 dark:border-primary/30 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                >
                  {classesList.map((cls, idx) => (
                    <option key={idx} value={cls}>{cls}</option>
                  ))}
                </select>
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
                {loading ? 'Submitting Application...' : 'Send Application'}
                <Send className="h-4 w-4" />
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
