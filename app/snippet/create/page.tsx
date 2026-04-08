import { Button } from '@/components/ui/button'
import { SnippetEditor } from '@/components/snippet-editor'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Create Snippet - Code Clipboard',
  description: 'Create a new code snippet to share',
}

export default function CreateSnippetPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">New Snippet</h1>
              <p className="text-muted-foreground mt-1">
                Create a new code snippet to share
              </p>
            </div>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>

          {/* Editor */}
          <SnippetEditor />
        </div>
      </div>
    </main>
  )
}
