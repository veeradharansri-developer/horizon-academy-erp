'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';
import { User, Lock, ArrowRight, ShieldCheck, UserCheck, Users, GraduationCap } from 'lucide-react';

// Pre-fill credentials based on selected role tab for easy testing!
const credentials = {
  admin: { email: 'admin@school.com', password: 'password123' },
  teacher: { email: 'teacher.math@school.com', password: 'password123' },
  student: { email: 'student.amit@school.com', password: 'password123' },
  parent: { email: 'parent.rajesh@gmail.com', password: 'password123' },
};

export default function Login() {
  const [selectedRole, setSelectedRole] = useState('student');
  const [email, setEmail] = useState(credentials.student.email);
  const [password, setPassword] = useState(credentials.student.password);
  const [error, setError] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const router = useRouter();

  const { login, user } = useAuth();

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    const creds = credentials[roleId];
    if (creds) {
      setEmail(creds.email);
      setPassword(creds.password);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFormLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        // Redirect based on actual role from the API, not the UI tab
        const role = result.role;
        if (role === 'admin') router.push('/admin-dashboard');
        else if (role === 'teacher') router.push('/teacher-dashboard');
        else if (role === 'student') router.push('/student-dashboard');
        else if (role === 'parent') router.push('/parent-portal');
      } else {
        setError(result.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('A connection error occurred. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  const roleTabs = [
    { id: 'student', name: 'Student', icon: Users },
    { id: 'teacher', name: 'Teacher', icon: GraduationCap },
    { id: 'parent', name: 'Parent', icon: UserCheck },
    { id: 'admin', name: 'Admin', icon: ShieldCheck },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center py-16 px-4 bg-slate-50 dark:bg-slate-900/10 transition-colors">
        <div className="w-full max-w-md bg-card-bg border border-border-color rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">

          {/* Header branding */}
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-bold font-sans text-slate-800 dark:text-white">ERP Portal Login</h2>
            <p className="text-xs text-muted-text">Select your role tab below to access your school records.</p>
          </div>

          {/* Role selector tabs */}
          <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {roleTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleRoleChange(tab.id)}
                  className={`flex flex-col items-center justify-center py-2 rounded-lg text-[10px] font-semibold transition-all cursor-pointer ${isSelected
                    ? 'bg-card-bg text-primary shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                >
                  <Icon className="h-4 w-4 mb-0.5" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5 flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="username@school.com"
                className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-text mb-1.5 flex items-center gap-1">
                <Lock className="h-3.5 w-3.5" />
                Security Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            {error && (
              <div className="text-xs text-danger font-semibold bg-danger/10 border border-danger/20 p-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={formLoading}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-3 text-sm font-semibold text-white shadow-md shadow-primary/15 hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              {formLoading ? 'Authenticating Credentials...' : 'Sign In to Portal'}
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

          </form>

          {/* Hint */}
          <div className="text-center text-[10px] text-muted-text leading-normal">
            <span className="font-bold text-slate-500">Test Note:</span> Clicking the tabs above automatically populates valid, pre-configured test accounts from our database.
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
