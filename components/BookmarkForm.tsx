'use client'

import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'
import type { Bookmark } from '@/lib/types'

type Props = {
  userId: string
  onBookmarkAdded: (bookmark: Bookmark) => void
}

export default function BookmarkForm({ userId, onBookmarkAdded }: Props) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !url.trim()) {
      alert('Please fill in both fields')
      return
    }

    setLoading(true)

    const { data, error } = await supabase
      .from('bookmarks')
      .insert({
        title: title.trim(),
        url: url.trim(),
        user_id: userId,
      })
      .select()
      .single()

    if (error) {
      console.error('Error adding bookmark:', error)
      alert('Failed to add bookmark')
    } else {
      //Immediate UI update (no referesh)
      onBookmarkAdded(data)

      setTitle('')
      setUrl('')
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">
        Add New Bookmark
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My Favorite Site"
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            URL
          </label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:text-white"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {loading ? 'Adding...' : 'Add Bookmark'}
        </button>
      </div>
    </form>
  )
}
