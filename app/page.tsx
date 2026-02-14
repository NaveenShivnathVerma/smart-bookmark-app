'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import AuthButton from '@/components/AuthButton'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'
import type { Bookmark } from '@/lib/types'

export default function Home() {
  const supabase = createClient()

  const [session, setSession] = useState<any>(null)
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial session fetch
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  // ⛔ STOP infinite spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                Smart Bookmark App
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Save and organize your favorite links
              </p>
            </div>
            <AuthButton session={session} />
          </div>
        </div>

        {/* Main Content */}
        {session ? (
          <div className="space-y-8">
            <BookmarkForm
              userId={session.user.id}
              onBookmarkAdded={(bookmark) =>
                setBookmarks((prev) => [bookmark, ...prev])
              }
            />

            <BookmarkList
              userId={session.user.id}
              bookmarks={bookmarks}
              setBookmarks={setBookmarks}
            />
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
            <h2 className="text-2xl font-bold mb-2">
              Welcome to Smart Bookmark
            </h2>
            <p className="text-gray-600">
              Please sign in to continue
            </p>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          Built with Next.js, Supabase, and Tailwind CSS
        </div>
      </div>
    </main>
  )
}
