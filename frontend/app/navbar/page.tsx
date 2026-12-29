"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function NavBar({
  notificationCount = 2,
  initials = "KW",
  onLogout,
}: {
  notificationCount?: number;
  initials?: string;
  onLogout?: () => void;
}) {
  const [dark, setDark] = useState(false);

  // Sync with the <html> dark class on mount
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 transition-colors sm:px-6 dark:border-gray-800 dark:bg-[#0d140a]">
      {/* Left: Brand Logo */}
      <Link
        href="/merchant"
        className="flex shrink-0 items-center gap-2 sm:gap-2.5"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-lg font-black text-white sm:h-9 sm:w-9 sm:rounded-xl sm:text-xl">
          G
        </div>
        <span className="text-lg font-black tracking-tight text-blue-500 sm:text-xl dark:text-white">
          GlobalPay.bt
        </span>
      </Link>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Light / Dark Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f3f3f0] text-[#112306] transition hover:bg-gray-200 sm:h-10 sm:w-10 dark:bg-gray-800 dark:text-blue-500 dark:hover:bg-gray-700"
        >
          {dark ? (
            // Sun icon
            <svg
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                strokeLinecap="round"
                d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
              />
            </svg>
          ) : (
            // Moon icon
            <svg
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
              />
            </svg>
          )}
        </button>

        {/* Notifications Bell */}
        <Link
          href="/merchants/notifications"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white dark:text-[#112306] transition hover:bg-gray-200 sm:h-10 sm:w-10 dark:text-gray-100 dark:hover:bg-gray-700"
        >
          <svg
            className="h-4 w-4 sm:h-5 sm:w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6.002 6.002 0 0 0-4-5.659V5a2 2 0 1 0-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"
            />
          </svg>
          {notificationCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c92a2a] px-1 text-[10px] font-bold text-white sm:h-5 sm:min-w-5 sm:text-[11px]">
              {notificationCount}
            </span>
          )}
        </Link>

        {/* User Initials Badge */}
        <Link
          href="/merchants/profile"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white transition hover:brightness-95 sm:h-10 sm:w-auto sm:min-w-12 sm:px-3 sm:text-sm"
        >
          {initials}
        </Link>

        {/* Log out Button (Icon on mobile, text pill on sm+) */}
        <button
          type="button"
          onClick={onLogout}
          aria-label="Log out"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-[#112306] transition hover:brightness-95 sm:h-10 sm:w-auto sm:px-5"
        >
          {/* Mobile Icon */}
          <svg
            className="h-4 w-4 sm:hidden"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          {/* Desktop Text */}
          <span className="hidden sm:inline text-white">Log out</span>
        </button>
      </div>
    </header>
  );
}
