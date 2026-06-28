import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, LedgerLine, Loader, Avatar, EmptyState } from '@/components/ui'
import { getMyProfile } from '@/services'
import {
  Bell, BookOpen, MessageSquare, Award, Users,
} from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: 'spring' as const, stiffness: 200, damping: 20 },
  },
}

export default function Dashboard() {
  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['my-profile'],
    queryFn: getMyProfile,
  })

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader variant="bounce" size="lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <main className="p-6">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="p-6">
        <EmptyState title="No profile data" message="Your profile information could not be found." />
      </main>
    )
  }

  const stats = [
    { label: 'Profile Views', value: '142', icon: Users, change: '+12%', color: 'from-ocean to-sage' },
    { label: 'Resources Shared', value: '8', icon: BookOpen, change: '+3', color: 'from-honor-gold to-amber-400' },
    { label: 'Forum Contributions', value: '24', icon: MessageSquare, change: '+5', color: 'from-coral to-marker-red' },
    { label: 'Points Earned', value: '250', icon: Award, change: '+40', color: 'from-lavender to-purple-400' },
  ]

  const recentActivity = [
    { icon: Bell, text: 'Emeka Nwachukwu replied to your forum post', time: '2 hours ago' },
    { icon: BookOpen, text: 'Your resource "Cell Division" received 3 new downloads', time: '5 hours ago' },
    { icon: Award, text: 'You earned the "Resource Sharer" badge', time: '1 day ago' },
    { icon: MessageSquare, text: 'New reply in "Best Assessment Methods" forum', time: '2 days ago' },
    { icon: Users, text: '3 new teachers joined your group "Biology Teachers Network"', time: '3 days ago' },
  ]

  return (
    <main className="p-4 lg:p-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-4 mb-8"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring' as const, stiffness: 300 }}
        >
          <Avatar name={profile?.user.fullName || 'User'} size="lg" />
        </motion.div>
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">
            Welcome back, {profile?.user.fullName?.split(' ')[0]}
          </h1>
          <p className="text-sm text-pencil">{profile?.professionalInfo?.designation ?? 'No designation'} at {profile?.professionalInfo?.institution ?? 'Unknown'}</p>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div key={stat.label} variants={itemVariants}>
              <Card variant="index-card">
                <CardContent className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-radius-md bg-gradient-to-br ${stat.color} shadow-sm`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-pencil">{stat.label}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-display font-semibold text-ink dark:text-paper">{stat.value}</span>
                      <motion.span
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, type: 'spring' as const }}
                        className="text-xs font-mono text-chalkboard dark:text-sage"
                      >
                        {stat.change}
                      </motion.span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="lg:col-span-2"
        >
          <Card variant="dossier">
            <CardHeader>
              <LedgerLine label="Recent Activity" />
            </CardHeader>
            <CardContent>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {recentActivity.map((item, i) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring' as const, stiffness: 200 }}
                      className="flex gap-3 group cursor-default"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink/5 dark:bg-paper/10 group-hover:bg-marker-red/10 transition-colors duration-200">
                        <Icon size={14} className="text-pencil group-hover:text-marker-red transition-colors duration-200" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-ink dark:text-paper group-hover:text-ink/80 dark:group-hover:text-paper/80 transition-colors">{item.text}</p>
                        <p className="text-xs text-pencil font-mono">{item.time}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Card variant="dossier">
            <CardHeader>
              <LedgerLine label="Profile Progress" />
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5, type: 'spring' as const, stiffness: 200 }}
                  className="relative mx-auto mb-3 flex h-24 w-24 items-center justify-center"
                >
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" className="text-ink/10 dark:text-paper/10" strokeWidth="3" />
                    <motion.circle
                      cx="18" cy="18" r="15.5" fill="none"
                      stroke="#D6473F" strokeWidth="3" strokeLinecap="round"
                      strokeDasharray="0 100"
                      animate={{
                        strokeDasharray: `${(profile?.completedSections || 0) / (profile?.totalSections || 10) * 100} 100`,
                      }}
                      transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                    />
                  </svg>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute text-lg font-display font-semibold text-ink dark:text-paper"
                  >
                    {profile?.completedSections}/{profile?.totalSections}
                  </motion.span>
                </motion.div>
                <p className="text-sm text-pencil">Sections completed</p>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={containerVariants}
                  className="mt-4 space-y-2 text-left"
                >
                  {['Basic Info', 'Professional Info', 'Qualifications', 'Methodology'].map((s) => (
                    <motion.div
                      key={s}
                      variants={itemVariants}
                      className="flex items-center gap-2 text-sm text-ink dark:text-paper"
                    >
                      <motion.svg
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                        whileHover={{ scale: 1.3, rotate: 10 }}
                        transition={{ type: 'spring' as const, stiffness: 300 }}
                      >
                        <motion.path
                          d="M3 7l3 3 5-5"
                          stroke="#1F3D33"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4, delay: 0.5 }}
                        />
                      </motion.svg>
                      {s}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
