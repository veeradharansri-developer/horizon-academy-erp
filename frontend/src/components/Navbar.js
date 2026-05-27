'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BookOpen, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Academics', href: '/academics' },
    { name: 'Faculty', href: '/faculty' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  const getDashboardHref = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin-dashboard';
    if (user.role === 'teacher') return '/teacher-dashboard';
    if (user.role === 'student') return '/student-dashboard';
    if (user.role === 'parent') return '/parent-portal';
    return '/login';
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border-color bg-card-bg/85 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-primary/20">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="font-sans text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent dark:from-secondary dark:to-primary">
                Horizon Academy
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-primary dark:hover:text-secondary ${
                    isActive
                      ? 'text-primary dark:text-secondary font-semibold'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href={getDashboardHref()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 dark:bg-secondary/10 dark:text-secondary dark:hover:bg-secondary/20 transition-all"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="rounded-lg p-2 text-slate-500 hover:text-danger hover:bg-danger/10 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/15 hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <User className="h-4 w-4" />
                Portal Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggler */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border-color bg-card-bg/95 backdrop-blur-lg animate-fade-in">
          <div className="space-y-1 px-2 pb-4 pt-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
                    isActive
                      ? 'bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <div className="border-t border-border-color mt-4 pt-4 px-3">
              {user ? (
                <div className="flex flex-col gap-2">
                  <div className="text-xs text-muted-text mb-1">Signed in as <strong>{user.username}</strong></div>
                  <Link
                    href={getDashboardHref()}
                    onClick={() => setIsOpen(false)}
                    className="flex justify-center items-center gap-2 w-full rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      logout();
                    }}
                    className="flex justify-center items-center gap-2 w-full rounded-lg border border-danger/30 text-danger hover:bg-danger/5 px-4 py-2.5 text-center text-sm font-semibold"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full rounded-lg bg-gradient-to-r from-primary to-secondary py-3 text-center text-sm font-semibold text-white shadow-md shadow-primary/10"
                >
                  Portal Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
