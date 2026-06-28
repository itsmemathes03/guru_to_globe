import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Badge,
  Avatar, EmptyState, Loader, SignatureStarburst,
} from '@/components/ui'
import { getBadges, getPointsLedger, getLeaderboard, getTotalPoints } from '@/services'
import { Award, Trophy, Star } from 'lucide-react'

type Tab = 'badges' | 'points' | 'leaderboard'

export default function RecognitionPage() {
  const [tab, setTab] = useState<Tab>('badges')

  const { data: badges, isLoading: badgesLoading, isError } = useQuery({ queryKey: ['badges'], queryFn: getBadges })
  const { data: pointsLedger, isLoading: pointsLoading } = useQuery({ queryKey: ['points'], queryFn: getPointsLedger })
  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery({ queryKey: ['leaderboard'], queryFn: getLeaderboard })
  const { data: totalPoints } = useQuery({ queryKey: ['total-points'], queryFn: getTotalPoints })

  const tabs = [
    { id: 'badges' as Tab, label: 'Badges', icon: Award },
    { id: 'points' as Tab, label: 'Points History', icon: Star },
    { id: 'leaderboard' as Tab, label: 'Leaderboard', icon: Trophy },
  ]

  if (isError) {
    return (
      <main className="p-6">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Recognition & Rewards</h1>
        <p className="text-sm text-pencil mt-1">Earn badges, points, and climb the leaderboard</p>
      </div>

      {/* Points summary */}
      <Card variant="dossier" className="mb-6">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-honor-gold/10">
              <Trophy size={24} className="text-honor-gold" />
            </div>
            <div>
              <p className="text-xs font-mono text-pencil">Total Points</p>
              <p className="text-3xl font-display font-semibold text-ink dark:text-paper">
                {(totalPoints as any)?.total ?? 0}
              </p>
              <p className="text-xs text-pencil">{badges?.filter((b) => b.earned).length || 0} badges earned</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="flex gap-2 mb-6" role="tablist" aria-label="Recognition sections">
        {tabs.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-radius-md text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                  : 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper hover:bg-ink/10 dark:hover:bg-paper/20'
              }`}
            >
              <Icon size={16} /> {t.label}
            </button>
          )
        })}
      </div>

      {/* Badges tab */}
      {tab === 'badges' && (
        <>
          {badgesLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader variant="bounce" size="lg" />
            </div>
          ) : badges?.length === 0 ? (
            <EmptyState title="No badges yet" message="Complete profile sections and contribute to earn badges." />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {badges?.map((badge) => (
                <Card key={badge.id} variant="index-card" className={`${badge.earned ? '' : 'opacity-50'}`}>
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-2">
                      {badge.earned ? (
                        <div className="relative">
                          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-honor-gold/20 border-2 border-honor-gold">
                            <Award size={24} className="text-honor-gold" />
                          </div>
                          {badge.earnedAt && (
                            <div className="absolute -top-1 -right-1">
                              <SignatureStarburst size={16} />
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/5 dark:bg-paper/10">
                          <Award size={24} className="text-pencil/50" />
                        </div>
                      )}
                    </div>
                    <h3 className={`text-sm font-medium ${badge.earned ? 'text-ink dark:text-paper' : 'text-pencil'}`}>{badge.name}</h3>
                    <p className="text-xs text-pencil mt-0.5">{badge.description}</p>
                    <Badge variant="gold" className="mt-2">{badge.category}</Badge>
                    {badge.earned && badge.earnedAt && (
                      <p className="text-xs font-mono text-pencil mt-2">Earned {new Date(badge.earnedAt).toLocaleDateString()}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {/* Points tab */}
      {tab === 'points' && (
        <>
          {pointsLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader variant="bounce" size="lg" />
            </div>
          ) : pointsLedger?.length === 0 ? (
            <EmptyState title="No points activity yet" message="Start contributing to earn points." />
          ) : (
            <Card variant="dossier">
              <CardContent className="p-4">
                <div className="space-y-1">
                  {pointsLedger?.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between py-2 px-3 rounded-radius-md hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-sm font-medium ${entry.points > 0 ? 'text-chalkboard' : 'text-pencil'}`}>
                          +{entry.points}
                        </span>
                        <span className="text-sm text-ink dark:text-paper">{entry.actionType.replace(/_/g, ' ')}</span>
                      </div>
                      <span className="text-xs font-mono text-pencil">{new Date(entry.createdAt).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Leaderboard tab */}
      {tab === 'leaderboard' && (
        <>
          {leaderboardLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader variant="bounce" size="lg" />
            </div>
          ) : (
            <Card variant="dossier">
              <CardContent className="p-4">
                <div className="space-y-1">
                  {leaderboard?.map((entry) => (
                    <div
                      key={entry.rank}
                      className={`flex items-center gap-3 py-3 px-3 rounded-radius-md transition-colors ${
                        entry.rank === 1 ? 'bg-honor-gold/5' : 'hover:bg-ink/5 dark:hover:bg-paper/5'
                      }`}
                    >
                      <span className={`w-8 text-center font-mono text-sm font-bold ${
                        entry.rank === 1 ? 'text-honor-gold' : entry.rank === 2 ? 'text-pencil' : entry.rank === 3 ? 'text-pencil' : 'text-pencil/50'
                      }`}>
                        {entry.rank}
                      </span>
                      <Avatar name={(entry as any).fullName} size="sm" />
                      <span className="flex-1 text-sm font-medium text-ink dark:text-paper">{(entry as any).fullName}</span>
                      <div className="text-right">
                        <span className="font-mono text-sm font-medium text-ink dark:text-paper">{entry.points.toLocaleString()} pts</span>
                        <span className="text-xs text-pencil font-mono ml-2">{(entry as any).badgeCount} badges</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </main>
  )
}
