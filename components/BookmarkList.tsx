'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Bookmark } from '@/lib/types'

type Props = {
  userId: string
  bookmarks: Bookmark[]
  setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>
}

export default function BookmarkList({
  userId,
  bookmarks,
  setBookmarks,
}: Props) {
  const supabase = createClient()

  //  DELETE with optimistic UI
  const deleteBookmark = async (id: string) => {
    
    setBookmarks((prev) => prev.filter((b) => b.id !== id))

    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Delete error:', error.message)
    }
  }

  useEffect(() => {
    // initial fetch
    const fetchBookmarks = async () => {
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (!error && data) {
        setBookmarks(data)
      }
    }

    fetchBookmarks()

    // realtime listener
    const channel = supabase
      .channel('bookmarks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === 'DELETE') {
            setBookmarks((prev) =>
              prev.filter((b) => b.id !== payload.old.id)
            )
          }

          if (payload.eventType === 'UPDATE') {
            setBookmarks((prev) =>
              prev.map((b) =>
                b.id === payload.new.id
                  ? (payload.new as Bookmark)
                  : b
              )
            )
          }

          if (payload.eventType === 'INSERT') {
            setBookmarks((prev) => [
              payload.new as Bookmark,
              ...prev,
            ])
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId, supabase, setBookmarks])

  if (bookmarks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
        No bookmarks yet. Add one above.
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">
        My Bookmarks ({bookmarks.length})
      </h2>

      <div className="space-y-3">
        {bookmarks.map((bookmark) => (
          <div
            key={bookmark.id}
            className="flex justify-between items-start p-4 border rounded-lg"
          >
            <div>
              <h3 className="font-medium">{bookmark.title}</h3>
              <a
                href={bookmark.url}
                target="_blank"
                className="text-sm text-blue-600 break-all"
              >
                {bookmark.url}
              </a>
            </div>

            {/* delete button */}
            <button
              onClick={() => deleteBookmark(bookmark.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
