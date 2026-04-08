'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Copy, ArrowLeft, Trash2 } from 'lucide-react'

type Snippet = {
  id: string
  content: string
  title: string
  language?: string
  created_at: string
  updated_at: string
}

export function SnippetViewer({ id }: { id: string }) {
  const router = useRouter()
  const [snippet, setSnippet] = useState<Snippet | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchSnippet()
  }, [id])

  const fetchSnippet = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/snippets/${id}`)
      if (!response.ok) throw new Error('Snippet not found')
      const data = await response.json()
      setSnippet(data)
      setError(null)
    } catch (err) {
      setError('Could not load snippet')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleCopyContent = () => {
    if (snippet) {
      navigator.clipboard.writeText(snippet.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Delete this snippet?')) return

    try {
      const response = await fetch(`/api/snippets/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        router.push('/')
      }
    } catch (err) {
      console.error('Error deleting:', err)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading snippet...</div>
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="text-center py-12 text-red-500">{error}</div>
        <Button onClick={() => router.push('/')} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>
    )
  }

  if (!snippet) {
    return <div className="text-center py-12">Snippet not found</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{snippet.title}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Language: {snippet.language} • Created{' '}
            {new Date(snippet.created_at).toLocaleDateString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleCopyContent} variant="default">
            <Copy className="w-4 h-4 mr-2" />
            {copied ? 'Copied!' : 'Copy Code'}
          </Button>
          <Button onClick={handleDelete} variant="destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Card className="p-4 bg-muted">
        <pre className="font-mono text-sm overflow-auto whitespace-pre-wrap break-words">
          {snippet.content}
        </pre>
      </Card>

      <Button onClick={() => router.push('/')} variant="outline">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>
    </div>
  )
}
