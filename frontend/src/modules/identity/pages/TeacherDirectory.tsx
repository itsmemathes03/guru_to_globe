import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, Select, Button,
  Avatar, Badge, LedgerLine, EmptyState, Loader,
} from '@/components/ui'
import { searchDirectory } from '@/services'
import type { DirectoryFilters } from '@/types'
import { Search, MapPin, SlidersHorizontal, X } from 'lucide-react'

const SUBJECTS = ['Biology', 'Chemistry', 'Physics', 'Mathematics', 'English', 'History', 'Geography', 'Computer Science', 'French']
const COUNTRIES = ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Uganda', 'Tanzania']

export default function TeacherDirectory() {
  const [filters, setFilters] = useState<DirectoryFilters>({
    query: '', subject: '', country: '', page: 1, perPage: 10,
  })
  const [showFilters, setShowFilters] = useState(false)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['directory', filters],
    queryFn: () => searchDirectory(filters),
  })

  function updateFilter(key: keyof DirectoryFilters, value: string | number) {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }))
  }

  function clearFilters() {
    setFilters({ query: '', subject: '', country: '', page: 1, perPage: 10 })
  }

  const hasActiveFilters = filters.query || filters.subject || filters.country

  if (isError) {
    return (
      <main className="p-6">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Teacher Directory</h1>
          <p className="text-sm text-pencil mt-1">Find and connect with educators worldwide</p>
        </div>
        <Button variant="secondary" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={16} /> Filters
        </Button>
      </div>

      {/* Search bar */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil" />
        <input
          type="text"
          aria-label="Search teachers"
          placeholder="Search by name, subject, school..."
          value={filters.query}
          onChange={(e) => updateFilter('query', e.target.value)}
          className="w-full rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent pl-10 pr-4 py-2.5 text-sm font-body text-ink dark:text-paper placeholder:text-pencil focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50 transition-colors"
        />
      </div>

      {/* Filter panel */}
      {showFilters && (
        <Card variant="dossier" className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                label="Subject"
                options={SUBJECTS.map((s) => ({ value: s, label: s }))}
                placeholder="All subjects"
                value={filters.subject}
                onChange={(e) => updateFilter('subject', e.target.value)}
              />
              <Select
                label="Country"
                options={COUNTRIES.map((c) => ({ value: c, label: c }))}
                placeholder="All countries"
                value={filters.country}
                onChange={(e) => updateFilter('country', e.target.value)}
              />
            </div>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 mt-3 text-xs text-pencil hover:text-marker-red transition-colors">
                <X size={14} /> Clear all filters
              </button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Active filter tags */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.query && <Badge variant="red">{filters.query}</Badge>}
          {filters.subject && <Badge variant="chalkboard">{filters.subject}</Badge>}
          {filters.country && <Badge variant="chalkboard">{filters.country}</Badge>}
        </div>
      )}

      <LedgerLine label={data ? `${data.length} teachers found` : 'Results'} />

      {/* Results */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : data?.length === 0 ? (
        <EmptyState
          title="No teachers found"
          message="No teachers match these filters yet — try widening your search."
          className="mt-8"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {data?.map((profile: any) => (
            <Link key={profile.id} to={`/profile/${profile.username}`}>
              <Card variant="index-card" className="hover:shadow-dossier transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Avatar name={profile.fullName} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-ink dark:text-paper truncate">{profile.fullName}</h3>
                      </div>
                      <p className="text-sm text-pencil">{profile.designation}</p>
                      <p className="text-xs text-pencil flex items-center gap-1 mt-0.5">
                        <MapPin size={12} /> {profile.city}, {profile.country}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {profile.subjectsTaught?.slice(0, 3).map((subj: string) => (
                          <Badge key={subj} variant="default">{subj}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination controls removed — pagination metadata not available in current response format */}
    </main>
  )
}
