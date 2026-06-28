import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Badge,
  LedgerLine, EmptyState, Loader,
} from '@/components/ui'
import { getKbArticles } from '@/services'
import { Search, BookMarked } from 'lucide-react'

const CATEGORIES = ['All', 'Guides', 'Best Practices', 'FAQs', 'Policy']

export default function KnowledgeBase() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const { data: articles, isLoading, isError } = useQuery({ queryKey: ['kb-articles'], queryFn: getKbArticles })

  const filtered = articles?.filter((a) => {
    if (category !== 'All' && a.category !== category) return false
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))) return false
    return true
  })

  return (
    <main className="p-4 lg:p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Knowledge Base</h1>
        <p className="text-sm text-pencil mt-1">Guides, best practices, FAQs, and policy documents</p>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil" />
        <input
          type="text"
          aria-label="Search knowledge base"
          placeholder="Search the knowledge base..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent pl-9 pr-3 py-2 text-sm font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
        />
      </div>

      <div className="flex gap-2 mb-6 flex-wrap" role="group" aria-label="Knowledge base category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`px-3 py-1.5 rounded-radius-md text-xs font-medium transition-colors ${
              category === cat
                ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                : 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper hover:bg-ink/10 dark:hover:bg-paper/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <LedgerLine label={`${filtered?.length || 0} articles`} />

      {isError ? (
        <EmptyState title="Could not load data" message="Please try again later." />
      ) : isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : filtered?.length === 0 ? (
        <EmptyState title="No articles found" message="Try a different search term or category." className="mt-8" />
      ) : (
        <div className="space-y-3 mt-4">
          {filtered?.map((article) => (
            <Card key={article.id} variant="index-card" className="hover:shadow-dossier transition-shadow cursor-pointer" onClick={() => navigate(`/learning/knowledge-base/${article.id}`)}>
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <BookMarked size={16} className="text-pencil shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-ink dark:text-paper text-sm">{article.title}</h3>
                    <p className="text-xs text-pencil mt-0.5 line-clamp-2">{article.body}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="default">{article.category}</Badge>
                      {article.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="chalkboard">{tag}</Badge>
                      ))}
                      <span className="text-xs font-mono text-pencil">{new Date(article.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
