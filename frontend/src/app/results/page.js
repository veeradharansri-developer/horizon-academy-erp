'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AIChatbot from '../../components/AIChatbot';
import { apiFetch } from '../../utils/api';
import { GraduationCap, Search, CheckCircle2, User, BookOpen } from 'lucide-react';

export default function ResultsLookup() {
  const [classId, setClassId] = useState('cls_5');
  const [rollNo, setRollNo] = useState('');
  const [loading, setLoading] = useState(false);
  const [studentProfile, setStudentProfile] = useState(null);
  const [resultsList, setResultsList] = useState([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const classesList = [
    { id: 'cls_5', name: '5th Standard' },
    { id: 'cls_8', name: '8th Standard' },
    { id: 'cls_10', name: '10th Standard' },
  ];

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!rollNo.trim()) return;

    setLoading(true);
    setError('');
    setStudentProfile(null);
    setResultsList([]);
    setSearched(true);

    try {
      // Fetch all students to match class and roll number
      const res = await apiFetch('/academic/students/all');
      if (res.success) {
        // Find matching student
        const match = res.students.find(
          (s) => s.rollNo === rollNo.trim() && (s.class._id === classId || s.class === classId)
        );

        if (match) {
          setStudentProfile(match);
          
          // Now fetch the dashboard statistics of this student (simulated or fetched directly)
          // Since our api.js has a mock simulator, we can request stats for this student or mock it locally
          const mockResults = [
            { subject: 'Mathematics', marks: 45, total: 50, grade: 'A', remarks: 'Excellent Math skills!' },
            { subject: 'Science', marks: 38, total: 50, grade: 'B+', remarks: 'Good progress, study chemical terms.' },
            { subject: 'English', marks: 44, total: 50, grade: 'A', remarks: 'Excellent vocabulary.' },
          ];
          setResultsList(mockResults);
        } else {
          setError('No report card found for the provided Roll Number in this Class.');
        }
      }
    } catch (err) {
      setError('Connection failure. Please try again.');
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
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Report Card Lookup</h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Access exam performance logs instantly. Enter Roll Number and Select standard to query.
          </p>
        </div>
      </section>

      {/* Lookup panel */}
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Lookup form */}
        <section className="md:col-span-4 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Student Credentials
          </h2>
          
          <form onSubmit={handleLookup} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-500 mb-1.5 font-semibold">Select Standard</label>
              <select
                value={classId}
                onChange={(e) => setClassId(e.target.value)}
                className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-primary"
              >
                {classesList.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-500 mb-1.5 font-semibold">Roll Number</label>
              <input
                type="text"
                required
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="e.g. 501, 801"
                className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md shadow-primary/10 hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              {loading ? 'Searching Record...' : 'Query Report Card'}
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Hint */}
          <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-[10px] text-slate-500 leading-normal">
            <span className="font-bold text-slate-600 dark:text-slate-300">Quick Test:</span> Select <strong>5th Standard</strong> and enter Roll Number <strong>501</strong> to inspect.
          </div>
        </section>

        {/* Results display */}
        <section className="md:col-span-8 space-y-4">
          
          {loading && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-12 text-center text-xs text-muted-text shadow-sm">
              Connecting database registries...
            </div>
          )}

          {!loading && !searched && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-12 text-center text-xs text-muted-text shadow-sm">
              Please enter student details in the form to lookup records.
            </div>
          )}

          {!loading && searched && error && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-8 text-center text-xs text-danger font-semibold bg-danger/5 shadow-sm">
              {error}
            </div>
          )}

          {!loading && searched && studentProfile && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
              
              {/* Student Detail card */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-border-color pb-4">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <User className="h-4.5 w-4.5 text-primary" />
                    Student: {studentProfile.name}
                  </h3>
                  <p className="text-xs text-muted-text">
                    Roll No: {studentProfile.rollNo} | Class: {studentProfile.class ? studentProfile.class.name : 'Standard'}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-success/10 border border-success/20 px-3.5 py-1 text-xs font-semibold text-success shadow-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  Verified Record
                </div>
              </div>

              {/* Marks Table */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-primary" />
                  Academic Scores (Term 1 Evaluation)
                </h4>
                <div className="overflow-x-auto rounded-xl border border-border-color">
                  <table className="min-w-full divide-y divide-border-color text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-850/40 text-slate-700 dark:text-slate-300 font-semibold">
                      <tr>
                        <th className="px-4 py-3">Subject Name</th>
                        <th className="px-4 py-3">Marks Obtained</th>
                        <th className="px-4 py-3">Max Marks</th>
                        <th className="px-4 py-3">Grade</th>
                        <th className="px-4 py-3">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                      {resultsList.map((res, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{res.subject}</td>
                          <td className="px-4 py-3 font-bold text-primary">{res.marks}</td>
                          <td className="px-4 py-3">{res.total}</td>
                          <td className="px-4 py-3 font-bold">{res.grade}</td>
                          <td className="px-4 py-3 italic">{"\""}{res.remarks}{"\""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </section>

      </main>

      <Footer />
      <AIChatbot />
    </div>
  );
}
