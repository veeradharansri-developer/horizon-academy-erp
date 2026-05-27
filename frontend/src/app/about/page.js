'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { Target, Compass, Sparkles, BookOpen } from 'lucide-react';

export default function About() {
  const values = [
    { title: 'Academic Rigour', desc: 'Focusing on core conceptual understanding in STEM subjects and literary analysis.', icon: BookOpen },
    { title: 'Integrity & Ethics', desc: 'Instilling value systems, honesty, empathy, and collaborative spirit.', icon: Compass },
    { title: 'Innovation', desc: 'Employing modern ERP dashboards and interactive tools to prepare kids for digital futures.', icon: Sparkles },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.15),transparent_40%)]"></div>
        <div className="mx-auto max-w-4xl relative z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Our Identity</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Discover the legacy, values, and vision that drive Horizon Academy in delivering outstanding primary and secondary education.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-5xl px-4 py-16 space-y-16">
        
        {/* History */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white font-sans">Our Journey</h2>
            <p className="text-sm leading-relaxed text-muted-text">
              Founded in 2012, Horizon Academy started with a clear aspiration: to provide high-quality, concept-driven schooling in Noida. Over the last decade, we have expanded to become an elite institution accommodating standard 1st to 10th standard classes, integrating modern computer laboratories and sports facilities.
            </p>
            <p className="text-sm leading-relaxed text-muted-text">
              We focus on building critical thinking habits, encouraging students to ask queries rather than just memorising coursework. Our digital ERP portals align parents, teachers, and student stats into a modern connected environment.
            </p>
          </div>
          <div className="md:col-span-5 bg-gradient-to-tr from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold text-lg font-serif">A Decade of Milestones</h3>
            <ul className="space-y-4 mt-6 text-xs border-l border-white/20 pl-4">
              <li>
                <strong className="block text-sm">2012</strong>
                Horizon Academy was established with standards 1st-5th.
              </li>
              <li>
                <strong className="block text-sm">2018</strong>
                Upgraded to Standard 10th with high-tech science laboratories.
              </li>
              <li>
                <strong className="block text-sm">2024</strong>
                Automated school administration using custom ERP dashboards.
              </li>
            </ul>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card-bg border border-border-color rounded-2xl p-8 shadow-sm space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Our Vision</h3>
            <p className="text-sm leading-relaxed text-muted-text">
              To be a beacon of creative learning, developing independent learners who possess the knowledge, values, and technological competence required to thrive and lead in a globalised economy.
            </p>
          </div>
          <div className="bg-card-bg border border-border-color rounded-2xl p-8 shadow-sm space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Our Mission</h3>
            <p className="text-sm leading-relaxed text-muted-text">
              To provide a safe, nurturing, and high-fidelity educational environment that empowers students to achieve academic excellence, develop integrity, and acquire critical-thinking habits using state-of-the-art resources.
            </p>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Pillars of Education</h2>
            <p className="text-xs text-muted-text mt-1">Our day-to-day work is guided by standard moral and educational practices.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm text-center space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">{v.title}</h4>
                  <p className="text-xs text-muted-text leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
