'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'

export function SnippetEditor() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [language, setLanguage] = useState('text')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSave = async () => {
    if (!content.trim()) {
      setError('Content cannot be empty')
      return
    }

    setSaving(true)
    setError(null)

    try {
      const response = await fetch('/api/snippets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title || 'Untitled',
          content,
          language,
        }),
      })

      if (!response.ok) throw new Error('Failed to save snippet')

      const snippet = await response.json()
      router.push(`/snippet/${snippet.id}`)
    } catch (err) {
      setError('Error saving snippet')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Title (optional)</label>
        <Input
          placeholder="Give your snippet a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={saving}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          disabled={saving}
          className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
        >
          <option value="text">Text</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="csharp">C#</option>
          <option value="go">Go</option>
          <option value="rust">Rust</option>
          <option value="sql">SQL</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="json">JSON</option>
          <option value="xml">XML</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Code</label>
        <Textarea
          placeholder="Paste your code here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={saving}
          rows={12}
          className="font-mono text-sm"
        />
      </div>

      {error && <div className="text-sm text-red-500">{error}</div>}

      <div className="flex gap-2">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Spinner /> : 'Save Snippet'}
        </Button>
        <Button
          variant="outline"
          onClick={() => router.back()}
          disabled={saving}
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}
