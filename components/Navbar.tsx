"use client"

import Link from "next/link"

import { isClient } from "@/lib/auth/roles"
import { authClient } from "@/lib/auth-client"

const navLinks = [
  { href: "/jobs", label: "Jobs" },
  { href: "/skills", label: "Skills" },
]

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              F
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              FreelanceHub
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {user && isClient(user.role) && (
              <Link
                href="/jobs/create"
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600"
              >
                Post a job
              </Link>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-200" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700"
                  aria-hidden
                >
                  {initials}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {user.name}
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    ({user.role})
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => authClient.signOut()}
                className="btn-secondary px-3 py-2"
              >
                Sign out
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-secondary hidden sm:inline-flex">
                Log in
              </Link>
              <Link href="/register" className="btn-primary">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
