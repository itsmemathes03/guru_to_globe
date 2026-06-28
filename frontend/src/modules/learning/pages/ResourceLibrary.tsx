import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Badge,
  ResourceTypeTag, LedgerLine, EmptyState, Loader,
} from '@/components/ui'
import { getResources } from '@/services'
import { Search, Download, Upload } from 'lucide-react'

const SUBJECTS = ['Biology', 'Chemistry', 'Physics', 'Mathematics', 'English', 'History', 'Computer Science']
const TYPES = ['ppt', 'pdf', 'worksheet', 'video', 'doc']

export default function ResourceLibrary() {
  const [search, setSearch] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  const { data: resources, isLoading, isError } = useQuery({ queryKey: ['resources'], queryFn: getResources })

  const filtered = resources?.filter((r) => {
    if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))) return false
    if (subjectFilter && r.subject !== subjectFilter) return false
    if (typeFilter && r.type !== typeFilter) return false
    return true
  })

  return (
    <main className="p-4 lg:p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Resource Library</h1>
          <p className="text-sm text-pencil mt-1">Discover and share teaching resources</p>
        </div>
        <Button onClick={() => {}}><Upload size={16} /> Upload Resource</Button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil" />
          <input
            type="text"
            aria-label="Search resources"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent pl-9 pr-3 py-2 text-sm font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent px-3 py-2 text-sm font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
        >
          <option value="">All Subjects</option>
          {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent px-3 py-2 text-sm font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
        >
          <option value="">All Types</option>
          {TYPES.map((t) => <option key={t} value={t}>{t.toUpperCase()}</option>)}
        </select>
      </div>

      <LedgerLine label={`${filtered?.length || 0} resources`} />

      {isError ? (
        <EmptyState title="Could not load data" message="Please try again later." />
      ) : isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : filtered?.length === 0 ? (
        <EmptyState title="No resources found" message="Try adjusting your search or filters." className="mt-8" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {filtered?.map((resource) => (
            <Card key={resource.id} variant="index-card" className="hover:shadow-dossier transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <ResourceTypeTag type={resource.type} />
                  <span className="flex items-center gap-1 text-xs text-pencil font-mono">
                    <Download size={12} /> {resource.downloadsCount}
                  </span>
                </div>
                <h3 className="font-medium text-ink dark:text-paper text-sm mb-1 line-clamp-2">{resource.title}</h3>
                <p className="text-xs text-pencil line-clamp-2 mb-2">{resource.description}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  <Badge variant="chalkboard">{resource.subject}</Badge>
                  <Badge>{resource.gradeLevel}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-pencil font-mono">{(resource as any).ownerName}</span>
                  <span className="text-xs text-pencil font-mono">{new Date(resource.createdAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
