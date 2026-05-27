'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AIChatbot from '../components/AIChatbot';
import { apiFetch } from '../utils/api';
import { Award, BookOpen, Clock, Users, GraduationCap, ChevronRight, MessageSquareQuote } from 'lucide-react';

export default function Home() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await apiFetch('/academic/announcements?audience=all');
        if (res.success) {
          setAnnouncements(res.announcements);
        }
      } catch (err) {
        console.error('Error fetching announcements:', err);
      }
    };
    fetchAnnouncements();
  }, []);

  const achievements = [
    { title: 'Best Education ERP Platform 2025', desc: 'Awarded for state-of-the-art school management integration.' },
    { title: '100% Board Success Rate', desc: 'Our standard 10th students achieved outstanding results for 8 consecutive years.' },
    { title: 'National Science Fair Champions', desc: '1st place in robotics project representation at Inter-School Expo.' },
  ];

  const quickNavs = [
    { title: 'Academic Curriculum', desc: 'Explore subject frameworks for standards 1st-10th.', href: '/academics', color: 'from-primary to-secondary' },
    { title: 'Admissions 2026', desc: 'Check guidelines and fill out the online application form.', href: '/admissions', color: 'from-accent to-yellow-500' },
    { title: 'Meet Our Faculty', desc: 'Learn more about our dedicated and qualified educators.', href: '/faculty', color: 'from-indigo-600 to-primary' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Latest Announcements Marquee Ticker */}
      {announcements.length > 0 && (
        <section className="bg-primary text-white py-2.5 overflow-hidden relative flex items-center border-b border-white/10">
          <div className="shrink-0 bg-accent px-4 py-1 text-xs uppercase tracking-wider font-extrabold font-sans shadow-md z-10 select-none">
            Announcements:
          </div>
          <div className="flex-grow overflow-hidden relative w-full flex items-center">
            <div className="animate-marquee inline-block whitespace-nowrap hover:[animation-play-state:paused] cursor-pointer">
              {announcements.map((ann, idx) => (
                <span key={idx} className="inline-flex items-center gap-2 mx-8 text-xs sm:text-sm font-semibold tracking-wide">
                  <Clock className="h-4 w-4 text-accent inline shrink-0" />
                  <strong>{ann.title}</strong>: {ann.content}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-24 px-4 sm:px-6 lg:px-8">
        {/* Dynamic Abstract Background Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.2),transparent_50%)]"></div>
        <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 border border-primary/30 px-3.5 py-1.5 text-sm font-semibold text-primary">
              <Award className="h-4 w-4 text-accent" />
              Accredited A+ Grade Institution
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
              Empowering Minds, <br />
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                Shaping Futures
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              Welcome to Horizon Academy. We combine academic rigour with modern technology to deliver a superior learning experience for standard 1st to 10th students.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:opacity-95 hover:scale-[1.02] transition-all"
              >
                Apply for Admission
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/50 hover:bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                ERP Portal Login
              </Link>
            </div>
          </div>
          
          {/* Decorative Presentation Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-square max-w-[420px] mx-auto rounded-3xl bg-gradient-to-tr from-primary/35 to-secondary/35 p-1 shadow-2xl relative">
              <div className="w-full h-full rounded-[22px] bg-slate-900 flex flex-col justify-center items-center text-center p-8 border border-white/5 space-y-4">
                <GraduationCap className="h-16 w-16 text-secondary animate-pulse" />
                <h3 className="text-xl font-bold font-sans">{"Nurturing Tomorrow's Leaders"}</h3>
                <p className="text-xs text-slate-400 leading-normal">
                  Our comprehensive curriculum merges scientific inquiry, mathematical logic, arts, and languages into a unified learning journey.
                </p>
                <div className="grid grid-cols-2 gap-4 w-full pt-4">
                  <div className="bg-slate-800/40 p-3.5 rounded-xl border border-white/5">
                    <div className="text-2xl font-black text-secondary">100%</div>
                    <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Pass Rate</div>
                  </div>
                  <div className="bg-slate-800/40 p-3.5 rounded-xl border border-white/5">
                    <div className="text-2xl font-black text-cyan-400">10+</div>
                    <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Labs & Clubs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="bg-slate-100 dark:bg-slate-900/40 py-10 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-primary">500+</div>
              <div className="text-xs sm:text-sm font-semibold text-muted-text mt-1">Active Students</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-primary">35+</div>
              <div className="text-xs sm:text-sm font-semibold text-muted-text mt-1">Certified Educators</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-primary">10</div>
              <div className="text-xs sm:text-sm font-semibold text-muted-text mt-1">Standards (1st to 10th)</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-primary">1:15</div>
              <div className="text-xs sm:text-sm font-semibold text-muted-text mt-1">Teacher-Student Ratio</div>
            </div>
          </div>
        </div>
      </section>


      {/* Quick Navigation Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white font-sans tracking-tight">
            Explore Horizon Academy
          </h2>
          <p className="text-muted-text text-sm mt-2">
            Get fast access to curriculums, check active admission parameters, or review profiles.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quickNavs.map((nav, idx) => (
            <Link
              key={idx}
              href={nav.href}
              className="group relative block overflow-hidden rounded-2xl bg-card-bg border border-border-color p-6 shadow-md hover:shadow-xl hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${nav.color} absolute top-0 left-0`}></div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors">
                {nav.title}
              </h3>
              <p className="text-sm text-muted-text mt-2 leading-relaxed">
                {nav.desc}
              </p>
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary mt-4 group-hover:gap-2.5 transition-all">
                Read details
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PrincipalMessage & Achievements */}
      <section className="bg-slate-50 dark:bg-slate-900/20 py-16 transition-colors border-y border-border-color">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Principal Message Card */}
          <div className="bg-card-bg rounded-2xl border border-border-color p-8 shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MessageSquareQuote className="h-6 w-6" />
              </div>
               <h3 className="text-2xl font-bold font-sans text-slate-800 dark:text-white">
                {"Principal's Message"}
              </h3>
              <p className="text-sm italic text-slate-600 dark:text-slate-300 leading-relaxed">
                {"\"At Horizon Academy, we believe that education is not merely the acquisition of facts, but the training of the mind to think. Our system is structured to help students from Standard 1st to 10th unlock their natural curiosity, learn core values, and adapt to a changing world using digital workflows.\""}
              </p>
            </div>
            <div className="mt-6 border-t border-border-color pt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                DR
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Dr. Richard Richardson</h4>
                <p className="text-xs text-muted-text">Principal, Ph.D. in Education</p>
              </div>
            </div>
          </div>

          {/* School Achievements */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold font-sans text-slate-800 dark:text-white">
                Recent Milestones
              </h3>
              <p className="text-muted-text text-sm mt-1">
                Reflecting our excellence and devotion to superior academic outcomes.
              </p>
            </div>

            <div className="space-y-4">
              {achievements.map((ach, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-card-bg border border-border-color shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">{ach.title}</h4>
                    <p className="text-xs text-muted-text mt-0.5">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
            What Parents Say
          </h2>
          <p className="text-muted-text text-sm mt-1">
            Read comments from families whose children study at Horizon Academy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card-bg rounded-2xl border border-border-color p-6 shadow-sm">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
              {"\"The online parent portal is a game changer. I can easily monitor Amit's homework assignments, check his attendance charts, and review Unit Test grades instantly without wait times.\""}
            </p>
            <div className="mt-4 font-semibold text-xs text-slate-800 dark:text-white">- Rajesh Kumar (Parent of Amit Kumar, Standard 5)</div>
          </div>
          <div className="bg-card-bg rounded-2xl border border-border-color p-6 shadow-sm">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
              {"\"Horizon Academy has a fantastic teaching team. The science labs and computer classes prepare students for real technical skill sets. The curriculum is perfectly structured.\""}
            </p>
            <div className="mt-4 font-semibold text-xs text-slate-800 dark:text-white">- Anjali Mehta (Parent of Rohan Mehta, Standard 8)</div>
          </div>
          <div className="bg-card-bg rounded-2xl border border-border-color p-6 shadow-sm">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
              {"\"The school assistant chatbot is incredible! My child Lucy uses it to check her timetable periods, which teaches her self-reliance and digital habits.\""}
            </p>
            <div className="mt-4 font-semibold text-xs text-slate-800 dark:text-white">- David Vance (Parent of Lucy Vance, Standard 10)</div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatbot />
    </div>
  );
}
