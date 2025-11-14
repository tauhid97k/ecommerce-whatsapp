"use client"

import Link from "next/link"
import { useSession, signOut } from "@/lib/auth-client"

export function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold">
              Directory CRM
            </Link>
            <Link
              href="/directory"
              className="text-sm font-medium hover:text-gray-600"
            >
              Browse Directory
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {session?.user ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium hover:text-gray-600"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="text-sm font-medium hover:text-gray-600"
                >
                  Profile
                </Link>
                <button
                  onClick={() => signOut()}
                  className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium hover:bg-gray-200"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium hover:text-gray-600"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
