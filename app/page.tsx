import { Button } from '@/components/ui/button'
import { SnippetList } from '@/components/snippet-list'
import Link from 'next/link'

export const metadata = {
  title: 'Code Clipboard',
  description: 'A minimal temporary code clipboard for sharing snippets across devices',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Code Clipboard</h1>
            <p className="text-muted-foreground">
              Share code snippets across all your devices instantly
            </p>
          </div>

          {/* Action Button */}
          <Link href="/snippet/create">
            <Button size="lg">+ New Snippet</Button>
          </Link>

          {/* Snippets List */}
          <SnippetList />
        </div>
      </div>
    </main>
  )
}
