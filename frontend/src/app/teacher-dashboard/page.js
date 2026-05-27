'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../utils/api';
import Sidebar from '../../components/Sidebar';
import { LayoutDashboard, UserCheck, PlusCircle, FileSpreadsheet, Check, Send, Bell } from 'lucide-react';

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // State for Mark Attendance
  const [selectedClassForAtt, setSelectedClassForAtt] = useState('');
  const [attStudentsList, setAttStudentsList] = useState([]);
  const [attDate, setAttDate] = useState(new Date().toISOString().split('T')[0]);
  const [attRecords, setAttRecords] = useState({}); // { studentId: 'Present'/'Absent'/'Late' }
  const [attLoading, setAttLoading] = useState(false);
  const [attSuccess, setAttSuccess] = useState(false);

  // State for Post Homework
  const [hwForm, setHwForm] = useState({ title: '', description: '', classId: '', subjectId: '', dueDate: '' });
  const [hwLoading, setHwLoading] = useState(false);
  const [hwSuccess, setHwSuccess] = useState(false);

  // State for Upload Marks
  const [marksForm, setMarksForm] = useState({ studentId: '', subjectId: '', examType: 'Unit Test 1', marksObtained: '', totalMarks: '50', grade: 'A', remarks: '' });
  const [marksClassId, setMarksClassId] = useState('');
  const [marksStudentsList, setMarksStudentsList] = useState([]);
  const [marksLoading, setMarksLoading] = useState(false);
  const [marksSuccess, setMarksSuccess] = useState(false);

  // State for Post Announcement
  const [annForm, setAnnForm] = useState({ title: '', content: '', targetAudience: 'all' });
  const [annLoading, setAnnLoading] = useState(false);
  const [annSuccess, setAnnSuccess] = useState(false);

  // State for Inquiries Review
  const [inquiries, setInquiries] = useState([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  // Authentication guard
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'teacher')) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch Dashboard Stats
  useEffect(() => {
    const fetchTeacherData = async () => {
      if (user && user.role === 'teacher') {
        try {
          const res = await apiFetch('/dashboard/teacher');
          if (res.success) {
            setData(res);
            if (res.classes.length > 0) {
              setSelectedClassForAtt(res.classes[0]._id);
              setMarksClassId(res.classes[0]._id);
              setHwForm((prev) => ({ ...prev, classId: res.classes[0]._id }));
            }
            if (res.subjects.length > 0) {
              setHwForm((prev) => ({ ...prev, subjectId: res.subjects[0]._id }));
              setMarksForm((prev) => ({ ...prev, subjectId: res.subjects[0]._id }));
            }
          }
        } catch (err) {
          console.error('Failed to load teacher stats:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchTeacherData();
  }, [user]);

  // Fetch Inquiries when tab changes to Inquiries Review
  useEffect(() => {
    const fetchInquiriesList = async () => {
      if (user && user.role === 'teacher' && activeTab === 'inquiries') {
        setInquiriesLoading(true);
        try {
          const res = await apiFetch('/academic/inquiries');
          if (res.success) {
            setInquiries(res.inquiries);
          }
        } catch (err) {
          console.error('Failed to fetch inquiries:', err);
        } finally {
          setInquiriesLoading(false);
        }
      }
    };
    fetchInquiriesList();
  }, [user, activeTab]);

  // Fetch student directories for selected class in Attendance
  useEffect(() => {
    const fetchAttendanceStudents = async () => {
      if (selectedClassForAtt) {
        try {
          const res = await apiFetch(`/teacher/classes/${selectedClassForAtt}/students`);
          if (res.success) {
            setAttStudentsList(res.students);
            // Pre-fill all as Present
            const initialRecs = {};
            res.students.forEach((s) => {
              initialRecs[s._id] = 'Present';
            });
            setAttRecords(initialRecs);
          }
        } catch (err) {
          console.error('Error fetching students:', err);
        }
      }
    };
    fetchAttendanceStudents();
  }, [selectedClassForAtt]);

  // Fetch student directories for Marks Form class selection
  useEffect(() => {
    const fetchMarksStudents = async () => {
      if (marksClassId) {
        try {
          const res = await apiFetch(`/teacher/classes/${marksClassId}/students`);
          if (res.success) {
            setMarksStudentsList(res.students);
            if (res.students.length > 0) {
              setMarksForm((prev) => ({ ...prev, studentId: res.students[0]._id }));
            }
          }
        } catch (err) {
          console.error('Error fetching students for marks:', err);
        }
      }
    };
    fetchMarksStudents();
  }, [marksClassId]);

  if (authLoading || loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-500 text-sm">
        Initializing Teacher Console Session...
      </div>
    );
  }

  if (!user || !data) return null;

  const profile = data.teacherProfile;
  const stats = data.stats;

  // Handle attendance state toggling
  const handleAttToggle = (studentId, status) => {
    setAttRecords((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleAttSubmit = async (e) => {
    e.preventDefault();
    setAttLoading(true);
    setAttSuccess(false);
    
    // Transform records
    const attendanceRecords = Object.keys(attRecords).map((sId) => ({
      studentId: sId,
      status: attRecords[sId],
    }));

    try {
      const res = await apiFetch('/teacher/attendance', {
        method: 'POST',
        body: JSON.stringify({
          classId: selectedClassForAtt,
          date: attDate,
          attendanceRecords,
        }),
      });

      if (res.success) {
        setAttSuccess(true);
        setTimeout(() => setAttSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAttLoading(false);
    }
  };

  const handleHwSubmit = async (e) => {
    e.preventDefault();
    setHwLoading(true);
    setHwSuccess(false);

    try {
      const res = await apiFetch('/teacher/homework', {
        method: 'POST',
        body: JSON.stringify(hwForm),
      });

      if (res.success) {
        setHwSuccess(true);
        setHwForm({
          title: '',
          description: '',
          classId: data.classes.length > 0 ? data.classes[0]._id : '',
          subjectId: data.subjects.length > 0 ? data.subjects[0]._id : '',
          dueDate: '',
        });
        setTimeout(() => setHwSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setHwLoading(false);
    }
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();
    setMarksLoading(true);
    setMarksSuccess(false);

    try {
      const res = await apiFetch('/teacher/results', {
        method: 'POST',
        body: JSON.stringify(marksForm),
      });

      if (res.success) {
        setMarksSuccess(true);
        setMarksForm((prev) => ({
          ...prev,
          marksObtained: '',
          remarks: '',
        }));
        setTimeout(() => setMarksSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setMarksLoading(false);
    }
  };

  const handleAnnSubmit = async (e) => {
    e.preventDefault();
    setAnnLoading(true);
    setAnnSuccess(false);

    try {
      const res = await apiFetch('/academic/announcements/new', {
        method: 'POST',
        body: JSON.stringify(annForm),
      });

      if (res.success) {
        setAnnSuccess(true);
        setAnnForm({ title: '', content: '', targetAudience: 'all' });
        const statsRes = await apiFetch('/dashboard/teacher');
        if (statsRes.success) {
          setData(statsRes);
        }
        setTimeout(() => setAnnSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAnnLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
          <div>
            <h1 className="text-xl font-bold font-sans">Welcome Back, {profile.name}!</h1>
            <p className="text-xs text-white/80 mt-1">Specialization: {profile.specialization} | Qualifications: {profile.qualification}</p>
          </div>
          <div className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-semibold shrink-0 w-fit">
            Academic Term 1: 2026
          </div>
        </div>

        {/* Tab 1: Overview Panel */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                  <LayoutDashboard className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Classes</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.classesCount}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30 text-success">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Total Students</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.studentsCount}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                  <PlusCircle className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Homework Active</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.homeworkCount}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Subjects Taught</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.subjectsCount}</div>
                </div>
              </div>
            </div>

            {/* Middle Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Classes list */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Assigned Core Classes</h3>
                <div className="divide-y divide-border-color text-xs">
                  {data.subjects.map((sub, idx) => (
                    <div key={idx} className="flex justify-between py-3">
                      <div>
                        <strong className="text-slate-850 dark:text-slate-200">{sub.class ? sub.class.name : 'Class'}</strong>
                        <p className="text-muted-text mt-0.5">Section: {sub.class ? sub.class.section : 'A'}</p>
                      </div>
                      <span className="bg-primary/10 text-primary font-bold px-2.5 py-1.5 rounded-lg shrink-0">
                        {sub.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* School Announcements */}
              <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">School ERP Notifications</h3>
                <div className="space-y-4">
                  {data.announcements.map((ann, idx) => (
                    <div key={idx} className="border-b border-border-color last:border-0 pb-3 last:pb-0 text-xs">
                      <h4 className="font-bold text-slate-800 dark:text-white">{ann.title}</h4>
                      <p className="text-muted-text mt-1 leading-relaxed">{ann.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Mark Attendance Panel */}
        {activeTab === 'attendance' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Attendance Checklist</h2>
                <p className="text-xs text-muted-text mt-0.5">Select class, date, and tick student status values.</p>
              </div>
              
              <div className="flex gap-4">
                <select
                  value={selectedClassForAtt}
                  onChange={(e) => setSelectedClassForAtt(e.target.value)}
                  className="rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs focus:outline-none"
                >
                  {data.classes.map((cls, idx) => (
                    <option key={idx} value={cls._id}>{cls.name}</option>
                  ))}
                </select>
                <input
                  type="date"
                  value={attDate}
                  onChange={(e) => setAttDate(e.target.value)}
                  className="rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs focus:outline-none"
                />
              </div>
            </div>

            {attStudentsList.length === 0 ? (
              <div className="text-center py-12 text-xs text-muted-text">No students found in this class.</div>
            ) : (
              <form onSubmit={handleAttSubmit} className="space-y-4">
                <div className="overflow-x-auto rounded-xl border border-border-color">
                  <table className="min-w-full divide-y divide-border-color text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/40 font-semibold text-slate-700 dark:text-slate-300">
                      <tr>
                        <th className="px-4 py-3">Roll No</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3 text-center">Status Toggle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color">
                      {attStudentsList.map((stud) => (
                        <tr key={stud._id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">{stud.rollNo}</td>
                          <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{stud.name}</td>
                          <td className="px-4 py-3 flex justify-center gap-2">
                            {['Present', 'Absent', 'Late'].map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleAttToggle(stud._id, st)}
                                className={`px-3 py-1 rounded-lg font-semibold text-[10px] transition-all cursor-pointer ${
                                  attRecords[stud._id] === st
                                    ? st === 'Present' ? 'bg-success text-white shadow-sm' : st === 'Absent' ? 'bg-danger text-white shadow-sm' : 'bg-warning text-white shadow-sm'
                                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {attSuccess && (
                  <div className="text-xs text-success font-semibold bg-success/10 border border-success/20 p-3 rounded-lg flex items-center gap-2">
                    <Check className="h-4 w-4" /> Attendance marked successfully for {attStudentsList.length} students!
                  </div>
                )}

                <button
                  type="submit"
                  disabled={attLoading}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-accent disabled:opacity-50 cursor-pointer"
                >
                  {attLoading ? 'Saving Logs...' : 'Submit Attendance Records'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Tab 3: Post Homework Panel */}
        {activeTab === 'homework' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-xl animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Create Homework Assignment</h2>
              <p className="text-xs text-muted-text mt-0.5">Post new worksheets or readings to class trackers.</p>
            </div>

            <form onSubmit={handleHwSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Class Standard</label>
                  <select
                    value={hwForm.classId}
                    onChange={(e) => setHwForm({ ...hwForm, classId: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {data.classes.map((cls, idx) => (
                      <option key={idx} value={cls._id}>{cls.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Subject</label>
                  <select
                    value={hwForm.subjectId}
                    onChange={(e) => setHwForm({ ...hwForm, subjectId: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {data.subjects.map((sub, idx) => (
                      <option key={idx} value={sub._id}>{sub.name} ({sub.class ? sub.class.name : ''})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Assignment Title</label>
                <input
                  type="text"
                  required
                  value={hwForm.title}
                  onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })}
                  placeholder="e.g. Exercise 5.2 - Fractions"
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Due Date</label>
                <input
                  type="date"
                  required
                  value={hwForm.dueDate}
                  onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })}
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Description & Guidelines</label>
                <textarea
                  required
                  rows="4"
                  value={hwForm.description}
                  onChange={(e) => setHwForm({ ...hwForm, description: e.target.value })}
                  placeholder="Describe instructions in detail..."
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary resize-none"
                ></textarea>
              </div>

              {hwSuccess && (
                <div className="text-xs text-success font-semibold bg-success/10 border border-success/20 p-3 rounded-lg flex items-center gap-2">
                  <Check className="h-4 w-4" /> Homework posted successfully on class panels!
                </div>
              )}

              <button
                type="submit"
                disabled={hwLoading}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                {hwLoading ? 'Uploading assignment...' : 'Publish Homework Task'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* Tab 4: Upload Marks Panel */}
        {activeTab === 'results' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-xl animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Upload Student Marks</h2>
              <p className="text-xs text-muted-text mt-0.5">Post evaluation records directly to student profiles.</p>
            </div>

            <form onSubmit={handleMarksSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Select Class</label>
                  <select
                    value={marksClassId}
                    onChange={(e) => setMarksClassId(e.target.value)}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {data.classes.map((cls, idx) => (
                      <option key={idx} value={cls._id}>{cls.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Select Student</label>
                  <select
                    value={marksForm.studentId}
                    onChange={(e) => setMarksForm({ ...marksForm, studentId: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {marksStudentsList.map((stud, idx) => (
                      <option key={idx} value={stud._id}>{stud.name} (Roll: {stud.rollNo})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Subject</label>
                  <select
                    value={marksForm.subjectId}
                    onChange={(e) => setMarksForm({ ...marksForm, subjectId: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {data.subjects.map((sub, idx) => (
                      <option key={idx} value={sub._id}>{sub.name} ({sub.class ? sub.class.name : ''})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Exam Term</label>
                  <select
                    value={marksForm.examType}
                    onChange={(e) => setMarksForm({ ...marksForm, examType: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    <option value="Unit Test 1">Unit Test 1</option>
                    <option value="Unit Test 2">Unit Test 2</option>
                    <option value="Term 1 Exams">Term 1 Exams</option>
                    <option value="Final Board Exams">Final Board Exams</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Marks Obtained</label>
                  <input
                    type="number"
                    required
                    value={marksForm.marksObtained}
                    onChange={(e) => setMarksForm({ ...marksForm, marksObtained: e.target.value })}
                    placeholder="e.g. 42"
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Total Marks</label>
                  <input
                    type="number"
                    required
                    value={marksForm.totalMarks}
                    onChange={(e) => setMarksForm({ ...marksForm, totalMarks: e.target.value })}
                    placeholder="e.g. 50"
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1.5">Grade</label>
                  <select
                    value={marksForm.grade}
                    onChange={(e) => setMarksForm({ ...marksForm, grade: e.target.value })}
                    className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                  >
                    {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C', 'D', 'F'].map((g, idx) => (
                      <option key={idx} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Teacher Remarks</label>
                <input
                  type="text"
                  value={marksForm.remarks}
                  onChange={(e) => setMarksForm({ ...marksForm, remarks: e.target.value })}
                  placeholder="e.g. Excellent math skills! Keep it up."
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary"
                />
              </div>

              {marksSuccess && (
                <div className="text-xs text-success font-semibold bg-success/10 border border-success/20 p-3 rounded-lg flex items-center gap-2">
                  <Check className="h-4 w-4" /> Student report card updated successfully!
                </div>
              )}

              <button
                type="submit"
                disabled={marksLoading}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                {marksLoading ? 'Uploading scores...' : 'Upload Student Marks'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* Tab 5: Post Announcement Panel */}
        {activeTab === 'announcements' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-xl animate-fade-in">
            <div className="flex items-center gap-2 border-b border-border-color pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Publish School Announcement</h2>
                <p className="text-xs text-muted-text mt-0.5">Post notification banners to student and parent dashboards immediately.</p>
              </div>
            </div>

            <form onSubmit={handleAnnSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={annForm.title}
                  onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  placeholder="e.g. Weekly Class Test / Schedule Update"
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-850 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Target Audience</label>
                <select
                  value={annForm.targetAudience}
                  onChange={(e) => setAnnForm({ ...annForm, targetAudience: e.target.value })}
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary text-slate-800 dark:text-slate-200"
                >
                  <option value="all">Everyone (All Roles)</option>
                  <option value="student">Students Only</option>
                  <option value="parent">Parents Only</option>
                  <option value="teacher">Teachers Only</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Description Content</label>
                <textarea
                  required
                  rows="5"
                  value={annForm.content}
                  onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })}
                  placeholder="Write clear notification messages..."
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary resize-none text-slate-850 dark:text-white"
                ></textarea>
              </div>

              {annSuccess && (
                <div className="text-xs text-success font-semibold bg-success/10 border border-success/20 p-3 rounded-lg flex items-center gap-2">
                  <Check className="h-4 w-4" /> Announcement published successfully on targeted dashboards!
                </div>
              )}

              <button
                type="submit"
                disabled={annLoading}
                className="w-full inline-flex justify-center items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
              >
                {annLoading ? 'Publishing...' : 'Publish Announcement'}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
        {/* Tab 6: Inquiries Review */}
        {activeTab === 'inquiries' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-border-color pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Support & Contact Inquiries</h2>
                <p className="text-xs text-muted-text mt-0.5">Review message submissions received from the public website contact portal.</p>
              </div>
            </div>

            {inquiriesLoading ? (
              <div className="text-xs text-muted-text py-6 text-center">Loading inquiries...</div>
            ) : inquiries.length === 0 ? (
              <div className="text-xs text-muted-text py-12 text-center">No inquiry messages received yet.</div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {inquiries.map((inq) => (
                  <div key={inq.id || inq._id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-border-color space-y-3 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary">
                          {inq.id || 'INQ'}
                        </span>
                        <h4 className="text-sm font-bold text-slate-850 dark:text-white mt-1.5">{inq.subject}</h4>
                      </div>
                      <span className="text-[10px] text-muted-text font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg shrink-0 w-fit">
                        {inq.date ? new Date(inq.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs border-t border-b border-border-color/60 py-2.5 my-2">
                      <div>
                        <span className="text-slate-400 font-semibold mr-1">Sender:</span>
                        <span className="text-slate-700 dark:text-slate-350 font-bold">{inq.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold mr-1">Email:</span>
                        <a href={`mailto:${inq.email}`} className="text-primary hover:underline font-semibold">{inq.email}</a>
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Message Description</span>
                      <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-white dark:bg-slate-950/40 p-3.5 rounded-xl border border-border-color/60">
                        {inq.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}
