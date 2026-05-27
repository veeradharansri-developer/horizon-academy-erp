'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { apiFetch } from '../../utils/api';
import { Mail, Phone, GraduationCap, Award } from 'lucide-react';

export default function Faculty() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await apiFetch('/academic/teachers');
        if (res.success) {
          setTeachers(res.teachers);
        }
      } catch (err) {
        console.error('Error fetching teachers:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.15),transparent_40%)]"></div>
        <div className="mx-auto max-w-4xl relative z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Our Faculty</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Meet the experienced, dedicated, and highly qualified educators shaping future leaders at Horizon Academy.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-16">
        
        {loading ? (
          <div className="text-center py-12 text-sm text-slate-500">Loading educators directory...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachers.map((teacher, idx) => (
              <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between items-center text-center group">
                <div className="space-y-4 w-full">
                  
                  {/* Photo Placeholder/Avatar */}
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-2xl font-black mx-auto shadow-md shadow-primary/10">
                    {teacher.name.split(' ').slice(-1)[0].substring(0, 2).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors">
                      {teacher.name}
                    </h3>
                    <p className="text-xs text-primary font-semibold uppercase tracking-wider mt-0.5">
                      {teacher.specialization}
                    </p>
                  </div>

                  <div className="border-t border-border-color pt-4 text-xs text-muted-text space-y-2 text-left">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-slate-400" />
                      <span>{teacher.qualification}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-400" />
                      <span className="truncate">{teacher.email}</span>
                    </div>
                    {teacher.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-slate-400" />
                        <span>{teacher.phone}</span>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
