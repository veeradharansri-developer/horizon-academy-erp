'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../utils/api';
import Sidebar from '../../components/Sidebar';
import AIChatbot from '../../components/AIChatbot';
import { Calendar, UserCheck, ClipboardList, GraduationCap, Clock, Award, BookOpen, CheckSquare, PlusCircle, Bell } from 'lucide-react';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // Authentication guard
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'student')) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch Dashboard Stats
  useEffect(() => {
    const fetchStudentData = async () => {
      if (user && user.role === 'student') {
        try {
          const res = await apiFetch('/dashboard/student');
          if (res.success) {
            setData(res);
          }
        } catch (err) {
          console.error('Failed to load student statistics:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchStudentData();
  }, [user]);

  // Fetch Announcements when tab changes to Announcements
  useEffect(() => {
    const fetchAnnouncementsList = async () => {
      if (user && user.role === 'student' && activeTab === 'announcements') {
        try {
          const res = await apiFetch('/academic/announcements?audience=student');
          if (res.success) {
            setData((prev) => prev ? { ...prev, announcements: res.announcements } : prev);
          }
        } catch (err) {
          console.error('Failed to fetch announcements:', err);
        }
      }
    };
    fetchAnnouncementsList();
  }, [user, activeTab]);

  if (authLoading || loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-500 text-sm">
        Initializing Student Portal Session...
      </div>
    );
  }

  if (!user || !data) return null;

  const profile = data.studentProfile;
  const stats = data.stats;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
          <div>
            <h1 className="text-xl font-bold font-sans">Welcome Back, {profile.name}!</h1>
            <p className="text-xs text-white/80 mt-1">Class: {profile.class ? profile.class.name : 'Unassigned'} | Roll No: {profile.rollNo}</p>
          </div>
          <div className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-semibold shrink-0 w-fit">
            Academic Term 1: 2026
          </div>
        </div>

        {/* Dynamic Views Tab Panels */}

        {/* Tab 1: Overview Panel */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Attendance</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.attendancePercentage}%</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30 text-success">
                  <ClipboardList className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Pending Homework</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.pendingHomework} Assignments</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Subjects Count</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.totalSubjects} Core Subjects</div>
                </div>
              </div>
            </div>

            {/* Announcements and Recent Grades Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Announcements */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Recent Announcements</h3>
                <div className="space-y-4">
                  {data.announcements.map((ann, idx) => (
                    <div key={idx} className="border-b border-border-color last:border-0 pb-3 last:pb-0 text-xs">
                      <h4 className="font-bold text-slate-800 dark:text-white">{ann.title}</h4>
                      <p className="text-muted-text mt-1 leading-relaxed">{ann.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Grades */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Recent Exam Grades</h3>
                <div className="space-y-3">
                  {data.results.map((res, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 text-xs">
                      <div>
                        <div className="font-bold text-slate-800 dark:text-white">{res.subject ? res.subject.name : 'Subject'}</div>
                        <div className="text-muted-text mt-0.5">{res.examType} | Marks: {res.marksObtained}/{res.totalMarks}</div>
                      </div>
                      <span className="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                        {res.grade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Attendance Panel */}
        {activeTab === 'attendance' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Attendance History</h2>
              <p className="text-xs text-muted-text mt-0.5">Showing last 10 session logs.</p>
            </div>
            
            <div className="divide-y divide-border-color text-xs">
              {data.attendance.map((att, idx) => (
                <div key={idx} className="flex justify-between py-3">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{new Date(att.date).toDateString()}</span>
                  <span className={`font-semibold ${
                    att.status === 'Present' ? 'text-success' : att.status === 'Absent' ? 'text-danger' : 'text-warning'
                  }`}>
                    {att.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Homework Panel */}
        {activeTab === 'homework' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Active Homework Tasks</h2>
              <p className="text-xs text-muted-text mt-0.5">Review homework instructions and due dates.</p>
            </div>

            <div className="space-y-4">
              {data.homework.map((hw, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-border-color text-xs space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="bg-primary/10 text-primary text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                        {hw.subject ? hw.subject.name : 'Mathematics'}
                      </span>
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white mt-2">{hw.title}</h3>
                    </div>
                    <span className="text-muted-text font-semibold shrink-0">Due: {new Date(hw.dueDate).toDateString()}</span>
                  </div>
                  <p className="text-muted-text leading-relaxed mt-1">{hw.description}</p>
                  
                  {hw.attachments && hw.attachments.length > 0 && (
                    <div className="pt-2">
                      <a href={hw.attachments[0].url} className="text-primary hover:underline font-semibold inline-flex items-center gap-1">
                        Download Attachment: {hw.attachments[0].name}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Results Panel */}
        {activeTab === 'results' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Exam Report Cards</h2>
              <p className="text-xs text-muted-text mt-0.5">Detailed records of exams and evaluations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.results.map((res, idx) => (
                <div key={idx} className="border border-border-color rounded-2xl p-5 space-y-3 shadow-sm bg-slate-50 dark:bg-slate-900/10">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-slate-800 dark:text-white">{res.subject ? res.subject.name : 'Subject'}</span>
                    <span className="text-xs bg-primary/10 text-primary font-bold px-2 py-1 rounded-lg">{res.grade}</span>
                  </div>
                  <div className="text-xs text-muted-text space-y-1">
                    <div>Exam: <span className="text-slate-800 dark:text-slate-200">{res.examType}</span></div>
                    <div>Marks: <span className="text-slate-800 dark:text-slate-200 font-bold">{res.marksObtained} / {res.totalMarks}</span></div>
                    {res.remarks && <div>Remarks: <span className="italic">{"\""}{res.remarks}{"\""}</span></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Timetable Panel */}
        {activeTab === 'timetable' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Weekly Period Schedule</h2>
              <p className="text-xs text-muted-text mt-0.5">Timings: 9:00 AM to 2:30 PM.</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border-color">
              <table className="min-w-full divide-y divide-border-color text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-semibold">
                  <tr>
                    <th className="px-4 py-3">Day</th>
                    <th className="px-4 py-3">P1 (9:00)</th>
                    <th className="px-4 py-3">P2 (10:00)</th>
                    <th className="px-4 py-3">P3 (11:00)</th>
                    <th className="px-4 py-3">P4 (12:00)</th>
                    <th className="px-4 py-3">P5 (1:30)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                  {data.timetable.map((dayRow, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-800 dark:text-white bg-slate-50/30">{dayRow.day}</td>
                      {dayRow.periods.map((p, pIdx) => (
                        <td key={pIdx} className="px-4 py-3">{p}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 6: Announcements Panel */}
        {activeTab === 'announcements' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center gap-2 border-b border-border-color pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">School ERP Announcements</h2>
                <p className="text-xs text-muted-text mt-0.5">Stay updated with latest notices from Horizon Academy teachers and admin.</p>
              </div>
            </div>

            <div className="space-y-4">
              {data.announcements.length === 0 ? (
                <div className="text-center py-12 text-xs text-muted-text">No active announcements for you at this time.</div>
              ) : (
                data.announcements.map((ann, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-border-color space-y-3 shadow-sm">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-white">{ann.title}</h3>
                      <span className="text-[10px] text-muted-text font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">
                        {new Date(ann.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-xs text-muted-text leading-relaxed whitespace-pre-line">{ann.content}</p>
                    <div className="text-[10px] text-slate-400 mt-2 font-semibold flex items-center gap-1">
                      <span>Target:</span>
                      <span className="capitalize px-1.5 py-0.5 rounded bg-primary/10 text-primary">{ann.targetAudience}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </main>

      <AIChatbot />
    </div>
  );
}
