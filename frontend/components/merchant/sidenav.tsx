"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Dashboard", href: "/merchants" },
  { name: "My Applications", href: "/merchants/applications" },
  { name: "Payment Providers", href: "/merchants/providers" },
  { name: "Receive Payments", href: "/merchants/receive" },
  { name: "Invoices", href: "/merchants/invoices" },
  { name: "Transactions", href: "/merchants/transactions" },
  { name: "Reports", href: "/merchants/reports" },
  { name: "Documents", href: "/merchants/documents" },
  { name: "Notifications", href: "/merchants/notifications" },
  { name: "Support", href: "/merchants/support" },
  { name: "Settings", href: "/merchants/settings" },
  { name: "Profile", href: "/merchants/profile" },
];

export default function SideNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const merchantName = "Karma";

  return (
    <div className="flex h-full flex-col border-b border-gray-200 bg-gray-50 px-3 py-4 dark:border-gray-800 dark:bg-black md:border-b-0 md:border-r md:px-2">
      {/* Header: Welcome text + Mobile Hamburger Button */}
      <div className="mb-2 flex h-16 items-center justify-between rounded-md bg-blue-600 px-4 md:h-24 md:items-end md:p-4">
        <Link
          href="/merchants"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-semibold tracking-tight text-white"
        >
          Welcome {merchantName}
        </Link>

        {/* Hamburger / Close Button (mobile only) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md text-white transition hover:bg-blue-700 md:hidden"
        >
          {menuOpen ? (
            // Close (X) icon
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Navigation Links (toggled on mobile, always visible on desktop) */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } grow flex-col justify-between space-y-1 overflow-y-auto md:flex`}
      >
        <div className="flex flex-col space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/merchants"
                ? pathname === "/merchants"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex h-10 shrink-0 items-center justify-start gap-2 rounded-md px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sky-100 text-blue-600 dark:bg-sky-900/40 dark:text-sky-400"
                    : "text-gray-700 hover:bg-gray-200/70 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                }`}
              >
                <span className="whitespace-nowrap">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Spacer to push Sign Out to the bottom on desktop */}
        <div className="hidden h-auto w-full grow rounded-md md:block" />
      </div>
    </div>
  );
}
