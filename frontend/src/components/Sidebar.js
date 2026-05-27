'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  LayoutDashboard,
  ClipboardList,
  GraduationCap,
  Calendar,
  FileText,
  UserCheck,
  PlusCircle,
  FileSpreadsheet,
  Users,
  Settings,
  LogOut,
  Home,
  Menu,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  if (!user) return null;

  const role = user.role;

  // Define sidebar options depending on user role
  const menuItems = {
    student: [
      { id: 'overview', name: 'Overview', icon: LayoutDashboard },
      { id: 'attendance', name: 'Attendance', icon: UserCheck },
      { id: 'homework', name: 'Homework', icon: ClipboardList },
      { id: 'results', name: 'Exam Results', icon: GraduationCap },
      { id: 'timetable', name: 'Class Timetable', icon: Calendar },
      { id: 'announcements', name: 'Announcements', icon: Bell },
    ],
    teacher: [
      { id: 'overview', name: 'Overview', icon: LayoutDashboard },
      { id: 'attendance', name: 'Mark Attendance', icon: UserCheck },
      { id: 'homework', name: 'Post Homework', icon: PlusCircle },
      { id: 'results', name: 'Upload Marks', icon: FileSpreadsheet },
      { id: 'announcements', name: 'Post Announcement', icon: PlusCircle },
      { id: 'inquiries', name: 'Inquiries Review', icon: Inbox },
    ],
    parent: [
      { id: 'overview', name: 'Children Stats', icon: LayoutDashboard },
      { id: 'homework', name: 'Homework Tracker', icon: ClipboardList },
      { id: 'results', name: 'Results Card', icon: GraduationCap },
      { id: 'fees', name: 'Fee Details', icon: FileText },
      { id: 'announcements', name: 'Announcements', icon: Bell },
    ],
    admin: [
      { id: 'overview', name: 'Analytics', icon: LayoutDashboard },
      { id: 'students', name: 'Manage Students', icon: Users },
      { id: 'teachers', name: 'Manage Teachers', icon: GraduationCap },
      { id: 'classes', name: 'Manage Classes', icon: BookOpen },
      { id: 'admissions', name: 'Admissions Panel', icon: Inbox },
      { id: 'announcements', name: 'Post Announcement', icon: PlusCircle },
      { id: 'inquiries', name: 'Inquiries Review', icon: Inbox },
    ],
  };

  const currentMenuItems = menuItems[role] || [];

  return (
    <>
      {/* Mobile top navigation bar */}
      <div className="flex h-16 items-center justify-between border-b border-border-color bg-card-bg px-4 md:hidden">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-1.5 font-bold">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="text-slate-800 dark:text-white">ERP Portal</span>
        </div>
        <div className="w-8"></div> {/* Spacer */}
      </div>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden"
        ></div>
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-card-bg border-r border-border-color transition-all duration-300 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} md:sticky`}
      >
        {/* Header Branding */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-border-color">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <BookOpen className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-800 dark:text-white truncate">
                Horizon ERP
              </span>
            </Link>
          )}
          {collapsed && (
            <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <BookOpen className="h-4 w-4" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* User Identity Panel */}
        <div className="p-4 border-b border-border-color">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-bold shadow-sm">
              {user.username.substring(0, 2).toUpperCase()}
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                  {user.profile ? user.profile.name : user.username}
                </h4>
                <p className="text-xs text-muted-text uppercase tracking-wider font-semibold truncate">
                  {role} Portal
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 space-y-1 p-3">
          {currentMenuItems.map((item) => {
            const Icon = item.icon;
            const isTabActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isTabActive
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`h-5 w-5 shrink-0`} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </button>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-border-color space-y-1">
          <Link
            href="/"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Home className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Back to Home</span>}
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-danger hover:bg-danger/10"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
