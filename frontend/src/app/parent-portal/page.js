'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../utils/api';
import Sidebar from '../../components/Sidebar';
import { UserCheck, ClipboardList, GraduationCap, DollarSign, Wallet, ShieldAlert, Award, Bell } from 'lucide-react';

export default function ParentPortal() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // Authentication guard
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch Dashboard Stats
  useEffect(() => {
    const fetchParentData = async () => {
      if (user && user.role === 'parent') {
        try {
          const res = await apiFetch('/dashboard/parent');
          if (res.success) {
            setData(res);
          }
        } catch (err) {
          console.error('Failed to load parent stats:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchParentData();
  }, [user]);

  // Fetch Announcements when tab changes to Announcements
  useEffect(() => {
    const fetchAnnouncementsList = async () => {
      if (user && user.role === 'parent' && activeTab === 'announcements') {
        try {
          const res = await apiFetch('/academic/announcements?audience=parent');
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
        Initializing Parent Portal Session...
      </div>
    );
  }

  if (!user || !data) return null;

  const profile = data.parentProfile;
  const childData = data.children[0]; // Let's take the first child for default view
  const feeDetails = data.feeDetails;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
          <div>
            <h1 className="text-xl font-bold font-sans">Welcome Back, {profile.name}!</h1>
            <p className="text-xs text-white/80 mt-1">Occupation: {profile.occupation} | Registered Email: {profile.email}</p>
            <p className="text-xs text-white/80 mt-1">Guardian of: {data.children.map((child) => child.student.name).join(', ')}</p>
          </div>
          <div className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-semibold shrink-0 w-fit">
            Academic Term 1: 2026
          </div>
        </div>

        {/* Tab 1: Children Overview Panel */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Child Profile Cards */}
            {data.children.map((child, idx) => (
              <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6">
                
                {/* Child header */}
                <div className="flex justify-between items-center border-b border-border-color pb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-800 dark:text-white">Child Profile: {child.student.name}</h3>
                    <p className="text-xs text-muted-text mt-0.5">Grade: {child.student.class ? child.student.class.name : 'N/A'} | Roll: {child.student.rollNo}</p>
                  </div>
                  <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-lg">
                    Academic Record Active
                  </span>
                </div>

                {/* Sub metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-border-color p-4 rounded-xl flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-text">Attendance Pct</div>
                      <div className="text-base font-bold text-slate-800 dark:text-white">{child.attendancePercentage}%</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-border-color p-4 rounded-xl flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30 text-success">
                      <ClipboardList className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-text">Homework Checked</div>
                      <div className="text-base font-bold text-slate-800 dark:text-white">{child.homeworkCount} Tasks</div>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-border-color p-4 rounded-xl flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-muted-text">Evaluation Status</div>
                      <div className="text-base font-bold text-slate-800 dark:text-white">Unit Test 1 (A Grade)</div>
                    </div>
                  </div>
                </div>

                {/* Grid for child details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Results preview */}
                  <div className="border border-border-color rounded-xl p-4 space-y-3">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Exam Report Summary</h4>
                    <div className="space-y-2 text-xs">
                      {child.results.map((res, rIdx) => (
                        <div key={rIdx} className="flex justify-between items-center py-2 border-b border-border-color last:border-0">
                          <div>
                            <strong>{res.subject ? res.subject.name : 'Mathematics'}</strong>
                            <p className="text-[10px] text-muted-text mt-0.5">{res.examType}</p>
                          </div>
                          <span className="font-bold text-primary">{res.marksObtained}/{res.totalMarks} ({res.grade})</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* School announcements */}
                  <div className="border border-border-color rounded-xl p-4 space-y-3">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">School PTM Notifications</h4>
                    <div className="space-y-3 text-xs">
                      {data.announcements.map((ann, aIdx) => (
                        <div key={aIdx} className="pb-2 border-b border-border-color last:border-0">
                          <h5 className="font-semibold text-slate-800 dark:text-white">{ann.title}</h5>
                          <p className="text-muted-text mt-0.5 leading-normal">{ann.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Homework Tracker */}
        {activeTab === 'homework' && childData && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Homework Tracker</h2>
              <p className="text-xs text-muted-text mt-0.5">Monitor homework lists published to {childData.student.name}{"'s class."}</p>
            </div>

            <div className="space-y-4">
              {childData.homework.map((hw, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-border-color text-xs space-y-1">
                  <span className="bg-primary/10 text-primary text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                    {hw.subject ? hw.subject.name : 'Subject'}
                  </span>
                  <h4 className="font-bold text-slate-800 dark:text-white mt-1.5">{hw.title}</h4>
                  <p className="text-muted-text leading-relaxed mt-0.5">{hw.description}</p>
                  <div className="text-[10px] text-slate-400 mt-2 font-semibold">Due: {new Date(hw.dueDate).toDateString()}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Results Card */}
        {activeTab === 'results' && childData && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Academic Performance Cards</h2>
              <p className="text-xs text-muted-text mt-0.5">Showing scores, totals, grades, and teacher remarks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {childData.results.map((res, idx) => (
                <div key={idx} className="border border-border-color rounded-xl p-5 bg-slate-50 dark:bg-slate-900/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-slate-800 dark:text-white">{res.subject ? res.subject.name : 'Subject'}</span>
                    <span className="text-xs bg-primary/10 text-primary font-bold px-2 py-1 rounded-md">{res.grade}</span>
                  </div>
                  <div className="text-xs text-muted-text space-y-1">
                    <div>Assessment: <span className="text-slate-800 dark:text-slate-200">{res.examType}</span></div>
                    <div>Marks Secured: <span className="text-slate-850 dark:text-slate-200 font-bold">{res.marksObtained} / {res.totalMarks}</span></div>
                    {res.remarks && <div>Teacher Remark: <span className="italic">{"\""}{res.remarks}{"\""}</span></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Fee Details Panel */}
        {activeTab === 'fees' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">School Tuition Ledgers</h2>
              <p className="text-xs text-muted-text mt-0.5">Academic Term 1 invoicing details.</p>
            </div>

            {/* Fee summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border border-border-color p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-text">Billed Fees</div>
                  <div className="text-base font-bold text-slate-800 dark:text-white">{feeDetails.termFee}</div>
                </div>
              </div>
              <div className="border border-border-color p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30 text-success">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-text">Paid Amount</div>
                  <div className="text-base font-bold text-slate-800 dark:text-white">{feeDetails.paidFee}</div>
                </div>
              </div>
              <div className="border border-border-color p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-text">Due Outstanding</div>
                  <div className="text-base font-bold text-slate-800 dark:text-white">{feeDetails.dueFee}</div>
                </div>
              </div>
            </div>

            {/* Invoices list */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Active Invoice Ledger</h3>
              <div className="overflow-x-auto rounded-xl border border-border-color">
                <table className="min-w-full divide-y divide-border-color text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-semibold">
                    <tr>
                      <th className="px-4 py-3">Term Item</th>
                      <th className="px-4 py-3">Billing Date</th>
                      <th className="px-4 py-3">Amount Billed</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                    <tr className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-semibold text-slate-800 dark:text-white">Term 1 Tuition + Activity Fee</td>
                      <td className="px-4 py-3">May 10, 2026</td>
                      <td className="px-4 py-3">₹15,000</td>
                      <td className="px-4 py-3">
                        <span className="bg-success/15 text-success font-bold px-2 py-0.5 rounded text-[10px]">
                          {feeDetails.status}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 5: Announcements Panel */}
        {activeTab === 'announcements' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center gap-2 border-b border-border-color pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">School Announcements</h2>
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
    </div>
  );
}
