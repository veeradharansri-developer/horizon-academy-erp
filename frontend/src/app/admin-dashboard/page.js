'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../utils/api';
import Sidebar from '../../components/Sidebar';
import { LayoutDashboard, Users, GraduationCap, BookOpen, Inbox, PlusCircle, Check, X, ShieldAlert, Award } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Lists data
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  
  // Loading sub-indicators
  const [listLoading, setListLoading] = useState(false);

  // Forms state
  const [studentForm, setStudentForm] = useState({ username: '', email: '', password: '', name: '', rollNo: '', classId: 'cls_5', dob: '', gender: 'Male', address: '', parentName: '', parentEmail: '', parentPhone: '' });
  const [studentSuccess, setStudentSuccess] = useState(false);

  const [teacherForm, setTeacherForm] = useState({ username: '', email: '', password: '', name: '', phone: '', qualification: '', specialization: '' });
  const [teacherSuccess, setTeacherSuccess] = useState(false);

  const [classForm, setClassForm] = useState({ name: '', section: '', classTeacherId: '' });
  const [classSuccess, setClassSuccess] = useState(false);
  const [editingClassId, setEditingClassId] = useState(null);
  const [classEditForm, setClassEditForm] = useState({ name: '', section: '', classTeacherId: '' });
  const [classEditSuccess, setClassEditSuccess] = useState(false);

  const [annForm, setAnnForm] = useState({ title: '', content: '', targetAudience: 'all' });
  const [annSuccess, setAnnSuccess] = useState(false);

  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  // Authentication guard
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // Fetch Dashboard Stats & Lists
  useEffect(() => {
    const fetchAdminStats = async () => {
      if (user && user.role === 'admin') {
        try {
          const res = await apiFetch('/dashboard/admin');
          if (res.success) {
            setData(res);
          }
        } catch (err) {
          console.error('Failed to load admin stats:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchAdminStats();
  }, [user]);

  // Load lists on tab change
  useEffect(() => {
    const loadListData = async () => {
      if (!user || user.role !== 'admin') return;
      setListLoading(true);
      try {
        if (activeTab === 'students') {
          const res = await apiFetch('/academic/students/all');
          if (res.success) setStudents(res.students);
        } else if (activeTab === 'teachers') {
          const res = await apiFetch('/academic/teachers');
          if (res.success) setTeachers(res.teachers);
        } else if (activeTab === 'admissions') {
          const res = await apiFetch('/academic/admissions');
          if (res.success) setAdmissions(res.admissions);
        } else if (activeTab === 'inquiries') {
          const res = await apiFetch('/academic/inquiries');
          if (res.success) setInquiries(res.inquiries);
        }
      } catch (err) {
        console.error('Error loading admin tables:', err);
      } finally {
        setListLoading(false);
      }
    };
    loadListData();
  }, [activeTab, user]);

  if (authLoading || loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-500 text-sm">
        Initializing ERP Admin Console...
      </div>
    );
  }

  if (!user || !data) return null;

  const stats = data.stats;

  // Form Submissions
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/academic/students', {
        method: 'POST',
        body: JSON.stringify(studentForm),
      });
      if (res.success) {
        setStudentSuccess(true);
        setStudentForm({ username: '', email: '', password: '', name: '', rollNo: '', classId: 'cls_5', dob: '', gender: 'Male', address: '', parentName: '', parentEmail: '', parentPhone: '' });
        // Refresh list
        const refreshed = await apiFetch('/academic/students/all');
        if (refreshed.success) setStudents(refreshed.students);
        setTimeout(() => setStudentSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/academic/teachers', {
        method: 'POST',
        body: JSON.stringify(teacherForm),
      });
      if (res.success) {
        setTeacherSuccess(true);
        setTeacherForm({ username: '', email: '', password: '', name: '', phone: '', qualification: '', specialization: '' });
        // Refresh list
        const refreshed = await apiFetch('/academic/teachers');
        if (refreshed.success) setTeachers(refreshed.teachers);
        setTimeout(() => setTeacherSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleClassSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/academic/classes', {
        method: 'POST',
        body: JSON.stringify(classForm),
      });
      if (res.success) {
        setClassSuccess(true);
        setClassForm({ name: '', section: '', classTeacherId: '' });
        fetchAdminStats(); // Refresh classes table
        setTimeout(() => setClassSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const startClassEdit = (cls) => {
    setEditingClassId(cls._id);
    setClassEditForm({ name: cls.name, section: cls.section, classTeacherId: cls.classTeacher || '' });
  };

  const cancelClassEdit = () => {
    setEditingClassId(null);
    setClassEditForm({ name: '', section: '', classTeacherId: '' });
  };

  const handleClassUpdate = async (e) => {
    e.preventDefault();
    if (!editingClassId) return;

    try {
      const res = await apiFetch(`/academic/classes/${editingClassId}`, {
        method: 'PUT',
        body: JSON.stringify(classEditForm),
      });
      if (res.success) {
        setClassEditSuccess(true);
        cancelClassEdit();
        fetchAdminStats();
        setTimeout(() => setClassEditSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAnnSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/academic/announcements/new', {
        method: 'POST',
        body: JSON.stringify(annForm),
      });
      if (res.success) {
        setAnnSuccess(true);
        setAnnForm({ title: '', content: '', targetAudience: 'all' });
        fetchAdminStats(); // Refresh announcements ticker list
        setTimeout(() => setAnnSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const refreshAdmissions = async () => {
    setListLoading(true);
    try {
      const res = await apiFetch('/academic/admissions');
      if (res.success) setAdmissions(res.admissions);
    } catch (err) {
      console.error('Failed to refresh admissions:', err);
    } finally {
      setListLoading(false);
    }
  };

  // Approve/Reject Admissions application
  const handleAdmissionStatus = async (id, status) => {
    try {
      const res = await apiFetch(`/academic/admissions/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      if (res.success) {
        setAdmissions((prev) =>
          prev.map((adm) => (adm.id === id ? { ...adm, status: status } : adm))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-x-hidden">
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
          <div>
            <h1 className="text-xl font-bold font-sans">Welcome to ERP Admin Desk</h1>
            <p className="text-xs text-white/80 mt-1">Status: Operational | Database fallback connection active</p>
          </div>
          <div className="text-xs bg-white/20 px-3 py-1.5 rounded-lg font-semibold shrink-0 w-fit">
            Academic Term 1: 2026
          </div>
        </div>

        {/* Tab 1: Overview Panel with custom SVG charts */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Students</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.students}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30 text-success">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Teachers</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.teachers}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Classes</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.classes}</div>
                </div>
              </div>
              <div className="bg-card-bg border border-border-color p-5 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500">
                  <Inbox className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-text">Parents</div>
                  <div className="text-xl font-bold text-slate-800 dark:text-white">{stats.parents}</div>
                </div>
              </div>
            </div>

            {/* Custom SVG Attendance Chart & Classes Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Custom SVG Bar Chart */}
              <div className="lg:col-span-7 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">Weekly Attendance Rate</h3>
                  <p className="text-xs text-muted-text mt-0.5">Average attendance percentages for the last 5 days.</p>
                </div>
                
                {/* SVG Chart Rendering */}
                <div className="w-full h-64 flex flex-col justify-between pt-4">
                  <div className="relative flex-1 flex items-end justify-around border-b border-border-color pb-2">
                    
                    {/* Grids and Y labels */}
                    <div className="absolute left-0 bottom-0 text-[10px] text-muted-text font-bold space-y-12">
                      <div>100%</div>
                      <div>50%</div>
                      <div>0%</div>
                    </div>

                    {/* Bar 1 */}
                    <div className="flex flex-col items-center gap-2 z-10 w-12">
                      <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500 animate-[fadeIn_0.5s]" style={{ height: '180px' }}></div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Mon (95%)</span>
                    </div>

                    {/* Bar 2 */}
                    <div className="flex flex-col items-center gap-2 z-10 w-12">
                      <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500" style={{ height: '174px' }}></div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Tue (92%)</span>
                    </div>

                    {/* Bar 3 */}
                    <div className="flex flex-col items-center gap-2 z-10 w-12">
                      <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500" style={{ height: '178px' }}></div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Wed (94%)</span>
                    </div>

                    {/* Bar 4 */}
                    <div className="flex flex-col items-center gap-2 z-10 w-12">
                      <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500" style={{ height: '169px' }}></div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Thu (89%)</span>
                    </div>

                    {/* Bar 5 */}
                    <div className="flex flex-col items-center gap-2 z-10 w-12">
                      <div className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-500" style={{ height: '172px' }}></div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Fri (91%)</span>
                    </div>

                  </div>
                </div>
              </div>

              {/* Classes List */}
              <div className="lg:col-span-5 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Active Classroom Stats</h3>
                <div className="divide-y divide-border-color text-xs overflow-y-auto max-h-64 scrollbar-none">
                  {data.classes.map((cls, idx) => (
                    <div key={idx} className="flex justify-between py-3">
                      <div>
                        <strong className="text-slate-850 dark:text-slate-200">{cls.name}</strong>
                        <p className="text-slate-400 mt-0.5">Teacher: {cls.classTeacherName}</p>
                      </div>
                      <span className="bg-primary/10 text-primary font-bold px-2 py-1 rounded-lg self-center">
                        {cls.studentCount} Studs
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Manage Students */}
        {activeTab === 'students' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
            {/* List */}
            <div className="lg:col-span-8 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-800 dark:text-white">Student Directory</h2>
              {listLoading ? (
                <div className="text-xs text-muted-text">Refreshing list...</div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-border-color">
                  <table className="min-w-full divide-y divide-border-color text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-850/40 text-slate-700 dark:text-slate-300 font-semibold">
                      <tr>
                        <th className="px-4 py-3">Roll</th>
                        <th className="px-4 py-3">Student Name</th>
                        <th className="px-4 py-3">Class</th>
                        <th className="px-4 py-3">Parent Name</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                      {students.map((stud) => (
                        <tr key={stud._id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-semibold">{stud.rollNo}</td>
                          <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{stud.name}</td>
                          <td className="px-4 py-3">{stud.class ? stud.class.name : 'N/A'}</td>
                          <td className="px-4 py-3">{stud.parent ? stud.parent.name : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Creation Form */}
            <div className="lg:col-span-4 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 h-fit">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Add Student Profile</h3>
              <form onSubmit={handleStudentSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">Student Full Name</label>
                  <input
                    type="text"
                    required
                    value={studentForm.name}
                    onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    placeholder="e.g. Amit Kumar"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-500 mb-1">Roll No</label>
                    <input
                      type="text"
                      required
                      value={studentForm.rollNo}
                      onChange={(e) => setStudentForm({ ...studentForm, rollNo: e.target.value })}
                      placeholder="e.g. 501"
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">Gender</label>
                    <select
                      value={studentForm.gender}
                      onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none text-slate-800 dark:text-slate-200"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-500 mb-1">Username</label>
                    <input
                      type="text"
                      required
                      value={studentForm.username}
                      onChange={(e) => setStudentForm({ ...studentForm, username: e.target.value })}
                      placeholder="amit_k"
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={studentForm.email}
                      onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                      placeholder="amit@school.com"
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={studentForm.password}
                    onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                    placeholder="password123"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">DOB</label>
                  <input
                    type="date"
                    required
                    value={studentForm.dob}
                    onChange={(e) => setStudentForm({ ...studentForm, dob: e.target.value })}
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Address</label>
                  <input
                    type="text"
                    required
                    value={studentForm.address}
                    onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                    placeholder="Dwarka, Delhi"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                
                {/* Parent Fields */}
                <div className="border-t border-border-color pt-3 mt-3">
                  <h4 className="font-bold text-slate-700 dark:text-slate-300 mb-2">Parent Details</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-slate-500 mb-1">Parent Full Name</label>
                      <input
                        type="text"
                        required
                        value={studentForm.parentName}
                        onChange={(e) => setStudentForm({ ...studentForm, parentName: e.target.value })}
                        placeholder="Mr. Rajesh Kumar"
                        className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Parent Email</label>
                      <input
                        type="email"
                        required
                        value={studentForm.parentEmail}
                        onChange={(e) => setStudentForm({ ...studentForm, parentEmail: e.target.value })}
                        placeholder="raj@gmail.com"
                        className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Parent Phone</label>
                      <input
                        type="tel"
                        required
                        value={studentForm.parentPhone}
                        onChange={(e) => setStudentForm({ ...studentForm, parentPhone: e.target.value })}
                        placeholder="9876500001"
                        className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {studentSuccess && (
                  <div className="text-[10px] text-success font-semibold bg-success/10 border border-success/20 p-2 rounded-lg flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" /> Student registered successfully!
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex justify-center items-center gap-1 rounded-xl bg-primary py-2.5 font-semibold text-white shadow-sm hover:bg-accent cursor-pointer"
                >
                  Create Profile
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 3: Manage Teachers */}
        {activeTab === 'teachers' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
            {/* List */}
            <div className="lg:col-span-8 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-800 dark:text-white">Teachers Directory</h2>
              {listLoading ? (
                <div className="text-xs text-muted-text">Refreshing list...</div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-border-color">
                  <table className="min-w-full divide-y divide-border-color text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-850/40 text-slate-700 dark:text-slate-300 font-semibold">
                      <tr>
                        <th className="px-4 py-3">Teacher Name</th>
                        <th className="px-4 py-3">Specialization</th>
                        <th className="px-4 py-3">Qualifications</th>
                        <th className="px-4 py-3">Phone</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                      {teachers.map((t) => (
                        <tr key={t._id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{t.name}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{t.specialization}</td>
                          <td className="px-4 py-3">{t.qualification}</td>
                          <td className="px-4 py-3">{t.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Creation Form */}
            <div className="lg:col-span-4 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 h-fit">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Add Teacher Profile</h3>
              <form onSubmit={handleTeacherSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">Teacher Full Name</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.name}
                    onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                    placeholder="e.g. Mrs. Sarah Smith"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Qualifications</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.qualification}
                    onChange={(e) => setTeacherForm({ ...teacherForm, qualification: e.target.value })}
                    placeholder="e.g. M.A. English, B.Ed."
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Specialization</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.specialization}
                    onChange={(e) => setTeacherForm({ ...teacherForm, specialization: e.target.value })}
                    placeholder="e.g. English Grammar"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={teacherForm.phone}
                    onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                    placeholder="+91 9999933333"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-500 mb-1">Username</label>
                    <input
                      type="text"
                      required
                      value={teacherForm.username}
                      onChange={(e) => setTeacherForm({ ...teacherForm, username: e.target.value })}
                      placeholder="teacher_s"
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={teacherForm.email}
                      onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                      placeholder="teacher@school.com"
                      className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Security Password</label>
                  <input
                    type="password"
                    required
                    value={teacherForm.password}
                    onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                    placeholder="password123"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>

                {teacherSuccess && (
                  <div className="text-[10px] text-success font-semibold bg-success/10 border border-success/20 p-2 rounded-lg flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" /> Teacher registered successfully!
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex justify-center items-center gap-1 rounded-xl bg-primary py-2.5 font-semibold text-white shadow-sm hover:bg-accent cursor-pointer"
                >
                  Create Profile
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 4: Manage Classes */}
        {activeTab === 'classes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
            {/* List */}
            <div className="lg:col-span-8 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-800 dark:text-white">Active Classroom Standard Directory</h2>
              <div className="overflow-x-auto rounded-xl border border-border-color">
                <table className="min-w-full divide-y divide-border-color text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-850/40 text-slate-700 dark:text-slate-300 font-semibold">
                    <tr>
                      <th className="px-4 py-3">Class Name</th>
                      <th className="px-4 py-3">Section</th>
                      <th className="px-4 py-3">Class Teacher</th>
                      <th className="px-4 py-3">Student Registry Count</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                    {data.classes.map((cls) => (
                      <tr key={cls._id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-bold text-slate-855 dark:text-white">{cls.name}</td>
                        <td className="px-4 py-3">{cls.section}</td>
                        <td className="px-4 py-3 font-semibold text-primary">{cls.classTeacherName}</td>
                        <td className="px-4 py-3 font-bold">{cls.studentCount}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => startClassEdit(cls)}
                            className="text-xs font-semibold text-primary hover:text-accent"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Creation Form */}
            <div className="lg:col-span-4 bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 h-fit">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Add New Class Standard</h3>
              <form onSubmit={handleClassSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-500 mb-1">Class Standard Name</label>
                  <input
                    type="text"
                    required
                    value={classForm.name}
                    onChange={(e) => setClassForm({ ...classForm, name: e.target.value })}
                    placeholder="e.g. 9th Standard"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Section</label>
                  <input
                    type="text"
                    required
                    value={classForm.section}
                    onChange={(e) => setClassForm({ ...classForm, section: e.target.value })}
                    placeholder="e.g. A"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Class Teacher ID (optional)</label>
                  <input
                    type="text"
                    value={classForm.classTeacherId}
                    onChange={(e) => setClassForm({ ...classForm, classTeacherId: e.target.value })}
                    placeholder="e.g. t_math"
                    className="w-full rounded-lg border border-border-color bg-slate-50 dark:bg-slate-900 px-3 py-2 focus:outline-none"
                  />
                </div>

                {classSuccess && (
                  <div className="text-[10px] text-success font-semibold bg-success/10 border border-success/20 p-2 rounded-lg flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" /> Class created successfully!
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex justify-center items-center gap-1 rounded-xl bg-primary py-2.5 font-semibold text-white shadow-sm hover:bg-accent cursor-pointer"
                >
                  Create Class
                </button>
              </form>

              {editingClassId && (
                <div className="bg-slate-50 dark:bg-slate-900/40 border border-border-color rounded-2xl p-4 space-y-3">
                  <h4 className="font-bold text-slate-800 dark:text-white text-sm">Edit Class Details</h4>
                  <form onSubmit={handleClassUpdate} className="space-y-3 text-xs">
                    <div>
                      <label className="block text-slate-500 mb-1">Class Name</label>
                      <input
                        type="text"
                        required
                        value={classEditForm.name}
                        onChange={(e) => setClassEditForm({ ...classEditForm, name: e.target.value })}
                        className="w-full rounded-lg border border-border-color bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Section</label>
                      <input
                        type="text"
                        required
                        value={classEditForm.section}
                        onChange={(e) => setClassEditForm({ ...classEditForm, section: e.target.value })}
                        className="w-full rounded-lg border border-border-color bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Class Teacher ID</label>
                      <input
                        type="text"
                        value={classEditForm.classTeacherId}
                        onChange={(e) => setClassEditForm({ ...classEditForm, classTeacherId: e.target.value })}
                        className="w-full rounded-lg border border-border-color bg-white dark:bg-slate-900 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    {classEditSuccess && (
                      <div className="text-[10px] text-success font-semibold bg-success/10 border border-success/20 p-2 rounded-lg">
                        Class updated successfully!
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button type="submit" className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-accent">
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={cancelClassEdit}
                        className="inline-flex items-center justify-center rounded-xl border border-border-color bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: Admissions Panel */}
        {activeTab === 'admissions' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-base font-bold text-slate-800 dark:text-white">Online Application Registries</h2>
              <button
                type="button"
                onClick={refreshAdmissions}
                className="text-xs font-semibold text-primary hover:text-accent"
              >
                Refresh Registry
              </button>
            </div>
            {listLoading ? (
              <div className="text-xs text-muted-text">Refreshing application files...</div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-border-color">
                <table className="min-w-full divide-y divide-border-color text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-850/40 text-slate-700 dark:text-slate-300 font-semibold">
                    <tr>
                      <th className="px-4 py-3">App ID</th>
                      <th className="px-4 py-3">Student Name</th>
                      <th className="px-4 py-3">Parent Name</th>
                      <th className="px-4 py-3">Phone</th>
                      <th className="px-4 py-3">Applied Class</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color text-slate-600 dark:text-slate-300">
                    {admissions.map((adm) => (
                      <tr key={adm.id} className="hover:bg-slate-50/50">
                        <td className="px-4 py-3 font-semibold text-primary">{adm.id}</td>
                        <td className="px-4 py-3 font-bold text-slate-850 dark:text-white">{adm.studentName}</td>
                        <td className="px-4 py-3">{adm.parentName}</td>
                        <td className="px-4 py-3">{adm.phone}</td>
                        <td className="px-4 py-3">{adm.appliedClass}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            adm.status === 'Approved' ? 'bg-success/15 text-success' : adm.status === 'Pending' ? 'bg-warning/15 text-warning' : 'bg-danger/15 text-danger'
                          }`}>
                            {adm.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 flex justify-center gap-2">
                          <button
                            onClick={() => handleAdmissionStatus(adm.id, 'Approved')}
                            className="p-1 rounded-lg hover:bg-success/10 text-success cursor-pointer"
                            title="Approve"
                          >
                            <Check className="h-4.5 w-4.5" />
                          </button>
                          <button
                            onClick={() => handleAdmissionStatus(adm.id, 'Rejected')}
                            className="p-1 rounded-lg hover:bg-danger/10 text-danger cursor-pointer"
                            title="Reject"
                          >
                            <X className="h-4.5 w-4.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 6: Announcements Editor */}
        {activeTab === 'announcements' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 max-w-xl animate-fade-in">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Publish School Announcement</h2>
              <p className="text-xs text-muted-text mt-0.5">Post notification banners to dashboards immediately.</p>
            </div>

            <form onSubmit={handleAnnSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-500 mb-1.5">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={annForm.title}
                  onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                  placeholder="e.g. Weekly Parent Teacher Meeting (PTM)"
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary"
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
                  <option value="teacher">Teachers Only</option>
                  <option value="parent">Parents Only</option>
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
                  className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 focus:outline-none focus:border-primary resize-none"
                ></textarea>
              </div>

              {annSuccess && (
                <div className="text-xs text-success font-semibold bg-success/10 border border-success/20 p-3 rounded-lg flex items-center gap-2">
                  <Check className="h-4 w-4" /> Announcement published successfully on targeted dashboards!
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex justify-center items-center gap-1 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-all cursor-pointer"
              >
                Publish Announcement
              </button>
            </form>
          </div>
        )}
        {/* Tab 7: Inquiries Review */}
        {activeTab === 'inquiries' && (
          <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-border-color pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Support & Contact Inquiries</h2>
                <p className="text-xs text-muted-text mt-0.5">Review message submissions received from the public website contact portal.</p>
              </div>
            </div>

            {listLoading ? (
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
