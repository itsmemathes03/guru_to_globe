import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Card, CardContent, Input, Button,
  Select, Skeleton, EmptyState,
} from '@/components/ui'
import { getSystemSettings } from '@/services'
import { Save } from 'lucide-react'

export default function AdminSettings() {
  const queryClient = useQueryClient()
  const [values, setValues] = useState<Record<string, string>>({})
  const [initialized, setInitialized] = useState(false)

  const { data: settings, isLoading, isError } = useQuery({
    queryKey: ['system-settings'],
    queryFn: getSystemSettings,
  })

  const saveMutation = useMutation({
    mutationFn: async (data: Record<string, string>) => {
      const { apiPut } = await import('@/services/api/client')
      return apiPut('/admin/settings', data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['system-settings'] })
    },
  })

  if (!initialized && settings) {
    const initial: Record<string, string> = {}
    if (Array.isArray(settings)) {
      for (const entry of settings as any) {
        initial[entry.key || entry] = entry.value || ''
      }
    } else {
      for (const [key, value] of Object.entries(settings as Record<string, unknown>)) {
        initial[key] = String(value)
      }
    }
    setValues(initial)
    setInitialized(true)
  }

  if (isLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16" />)}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <EmptyState title="Could not load settings" message="Please try again later." />
      </div>
    )
  }

  function handleChange(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }))
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    saveMutation.mutate(values)
  }

  const entries = settings
    ? (Array.isArray(settings)
      ? settings.map((s: any) => ({ key: s.key || s, value: s.value || '' }))
      : Object.entries(settings).map(([key, value]) => ({ key, value: String(value) })))
    : []

  return (
    <main className="p-4 lg:p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">System Settings</h1>
          <p className="text-sm text-pencil mt-1">Platform configuration and maintenance</p>
        </div>
        {saveMutation.isError && (
          <span className="text-sm text-marker-red">Save failed</span>
        )}
        {saveMutation.isSuccess && (
          <span className="text-sm text-chalkboard">Settings saved</span>
        )}
      </div>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            {entries.map(({ key, value }: { key: string; value: string }) => {
              const currentValue = values[key] ?? value
              const label = key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
              return key === 'maintenance_mode' || key === 'registration_open' || key === 'require_approval' ? (
                <Select
                  key={key}
                  label={label}
                  value={currentValue}
                  options={[{ value: 'true', label: 'Enabled' }, { value: 'false', label: 'Disabled' }]}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              ) : (
                <Input
                  key={key}
                  label={label}
                  value={currentValue}
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              )
            })}
            <div className="pt-4">
              <Button type="submit" loading={saveMutation.isPending}>
                <Save size={16} /> Save Settings
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
