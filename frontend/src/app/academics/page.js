'use client';

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { BookOpen, Award, CheckCircle, ArrowRight } from 'lucide-react';

export default function Academics() {
  const sections = [
    {
      title: 'Primary Wing (Standards 1st to 5th)',
      desc: 'Nurturing foundational skills in mathematics, environmental science, arts, and languages. Learning is play-based and interactive.',
      subjects: ['English & Grammar', 'Mathematics Foundations', 'Environmental Studies (EVS)', 'General Knowledge & Art', 'Physical Education'],
    },
    {
      title: 'Middle Wing (Standards 6th to 8th)',
      desc: 'Developing analytical skills, advanced science subjects, and deep logical coding structures. Focus shifts to scientific inquiry and calculations.',
      subjects: ['Mathematics & Geometry', 'General Science (Physics, Chemistry, Bio)', 'Social Science (History, Geography, Civics)', 'Computer Programming Basics', 'Secondary Languages (Hindi/Sanskrit)'],
    },
    {
      title: 'Secondary Wing (Standards 9th and 10th)',
      desc: 'Rigorous CBSE preparation aligned with national board parameters. Focus on practical physics experiments, complex algebra, and prose compositions.',
      subjects: ['Advanced Mathematics (Trigonometry, Calculus)', 'Physics & Chemistry Practicals', 'Biology & Environmental Systems', 'English Language & Literature', 'Information Technology & Data Science'],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent_40%)]"></div>
        <div className="mx-auto max-w-4xl relative z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Academics Curriculum</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Comprehensive learning maps custom built for standards 1st to 10th. Read through subjects, structures, and systems.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 mx-auto max-w-5xl px-4 py-16 space-y-12">
        
        {/* Curriculums */}
        <section className="space-y-8">
          {sections.map((sect, idx) => (
            <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Desc Column */}
              <div className="md:col-span-6 space-y-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <BookOpen className="h-4.5 w-4.5" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">{sect.title}</h3>
                <p className="text-sm leading-relaxed text-muted-text">{sect.desc}</p>
              </div>

              {/* Subjects Column */}
              <div className="md:col-span-6 border-l border-border-color md:pl-8 space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Core Subject Syllabus</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-200">
                  {sect.subjects.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-success shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </section>

        {/* Exam Schedules and Standards */}
        <section className="bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-border-color p-8 text-center space-y-4">
          <Award className="h-10 w-10 text-yellow-500 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Continuous & Comprehensive Evaluation</h3>
          <p className="text-xs text-muted-text max-w-xl mx-auto leading-relaxed">
            Our academic evaluations are divided into Unit Tests, Term 1 Assessments, and Final Examinations. This ensures a persistent, feedback-based monitoring of children{"'s"} learning indicators.
          </p>
        </section>

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
