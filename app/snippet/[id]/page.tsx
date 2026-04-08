import { SnippetViewer } from '@/components/snippet-viewer'

export const metadata = {
  title: 'View Snippet - Code Clipboard',
  description: 'View and copy a code snippet',
}

export default async function SnippetPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-3xl mx-auto px-4 py-8">
        <SnippetViewer id={id} />
      </div>
    </main>
  )
}
