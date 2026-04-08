'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trash2, Copy, Eye } from 'lucide-react'

type Snippet = {
  id: string
  content: string
  title: string
  language?: string
  created_at: string
  updated_at: string
}

export function SnippetList() {
  const [snippets, setSnippets] = useState<Snippet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchSnippets()
  }, [])

  const fetchSnippets = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/snippets')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setSnippets(data)
      setError(null)
    } catch (err) {
      setError('Error loading snippets')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this snippet?')) return

    try {
      const response = await fetch(`/api/snippets/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setSnippets(snippets.filter((s) => s.id !== id))
      }
    } catch (err) {
      console.error('Error deleting snippet:', err)
    }
  }

  const handleCopyId = (id: string) => {
    const url = `${window.location.origin}/snippet/${id}`
    navigator.clipboard.writeText(url)
  }

  if (loading) {
    return <div className="text-center py-8">Loading snippets...</div>
  }

  if (error) {
    return <div className="text-center py-8 text-red-500">{error}</div>
  }

  if (snippets.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No snippets yet. Create your first one!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {snippets.map((snippet) => (
        <Card key={snippet.id} className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {snippet.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {snippet.content.substring(0, 100)}...
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {new Date(snippet.created_at).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/snippet/${snippet.id}`}>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopyId(snippet.id)}
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(snippet.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
