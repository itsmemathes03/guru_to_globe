import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent,
  Avatar, Badge, LedgerLine, Loader, Button, EmptyState,
  SignatureCheckmark,
} from '@/components/ui'
import { getProfile } from '@/services'
import {
  MapPin, Briefcase, GraduationCap, BookOpen,
  Award, Users, Video, Globe, Mail, ExternalLink,
  Edit,
} from 'lucide-react'

export default function ProfileView() {
  const { username } = useParams()
  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['profile', username],
    queryFn: () => getProfile(username || 'me'),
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
      <main className="p-6 text-center">
        <h2 className="text-xl font-display font-semibold text-ink dark:text-paper">Profile not found</h2>
        <p className="text-pencil mt-2">This teacher hasn't published their profile yet.</p>
      </main>
    )
  }

  const user = profile.user
  const professionalInfo = profile.professionalInfo
  const educationalQualifications = profile.educationalQualifications
  const teachingMethodology = profile.teachingMethodology

  return (
    <main className="p-4 lg:p-6 max-w-4xl mx-auto">
      {/* Profile Hero — dossier header */}
      <Card variant="dossier" className="overflow-hidden">
        <div className="relative">
          {/* Graph-paper texture hero background */}
          <div className="absolute inset-0 bg-graph-paper" />
          <CardContent className="relative p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <Avatar name={user.fullName} size="xl" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-display font-semibold text-ink dark:text-paper">
                      {user.fullName}
                    </h1>
                    <p className="text-lg text-pencil mt-0.5">{professionalInfo?.designation}</p>
                    <p className="text-sm text-pencil flex items-center gap-1.5 mt-1">
                      <MapPin size={14} />
                      {user.city}, {user.country} &middot; {professionalInfo?.totalTeachingExperience ?? 0} years experience
                    </p>
                  </div>
                  <Link to={`/profile/${username}/edit`}>
                    <Button variant="secondary" size="sm">
                      <Edit size={14} /> Edit Profile
                    </Button>
                  </Link>
                </div>

                {/* Tag row */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {professionalInfo?.subjectsTaught?.slice(0, 4).map((s: string) => (
                    <Badge key={s} variant="chalkboard">{s}</Badge>
                  ))}
                  <Badge>{professionalInfo?.employmentStatus?.replace('_', ' ') ?? 'N/A'}</Badge>
                </div>

                {/* Contact & links */}
                <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-pencil">
                  <span className="flex items-center gap-1"><Mail size={12} /> {user.email}</span>
                  {user.linkedInUrl && <a href={user.linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-ink dark:hover:text-paper"><ExternalLink size={12} /> LinkedIn</a>}
                  {user.personalWebsite && <a href={user.personalWebsite} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-ink dark:hover:text-paper"><Globe size={12} /> Website</a>}
                </div>
              </div>
            </div>

            {/* Bio */}
            {profile.bio && (
              <p className="mt-4 text-sm text-ink dark:text-paper/90 leading-relaxed max-w-2xl">
                {profile.bio}
              </p>
            )}
          </CardContent>
        </div>
      </Card>

      {/* Experience */}
      {professionalInfo && (
        <>
          <LedgerLine label="Experience" />
          <Card variant="dossier">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase size={16} className="text-pencil" />
                <span className="font-medium text-ink dark:text-paper">{professionalInfo.designation}</span>
                <span className="text-xs font-mono text-pencil">{professionalInfo.institution}</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                {[
                  { label: 'Teaching Experience', value: `${professionalInfo.totalTeachingExperience} years` },
                  { label: 'Subjects Taught', value: String(professionalInfo.subjectsTaught?.length ?? 0) },
                  { label: 'Grades/Levels', value: String(professionalInfo.gradesLevels?.length ?? 0) },
                  { label: 'Expertise Areas', value: String(professionalInfo.areasOfExpertise?.length ?? 0) },
                ].map((s) => (
                  <div key={s.label} className="rounded-radius-md bg-ink/5 dark:bg-paper/5 p-3">
                    <p className="text-xs text-pencil font-mono">{s.label}</p>
                    <p className="text-lg font-display font-semibold text-ink dark:text-paper mt-1">{s.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Education */}
      <LedgerLine label="Education" />
      <Card variant="dossier">
        <CardContent className="p-6 space-y-4">
          {educationalQualifications.map((q) => (
            <div key={q.id} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                <GraduationCap size={18} className="text-pencil" />
              </div>
              <div>
                <p className="font-medium text-ink dark:text-paper">{q.degree} in {q.specialization}</p>
                <p className="text-sm text-pencil">{q.institution} &middot; {q.yearOfCompletion}</p>
                {q.grade && <p className="text-xs text-pencil font-mono">{q.grade}</p>}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Teaching Methodology */}
      {teachingMethodology && (
        <>
          <LedgerLine label="Methodology" />
          <Card variant="dossier">
            <CardContent className="p-6 space-y-4">
              {teachingMethodology.teachingPhilosophy && (
                <div>
                  <p className="text-sm italic text-ink dark:text-paper/90">&ldquo;{teachingMethodology.teachingPhilosophy}&rdquo;</p>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Methodologies', items: teachingMethodology.methodologiesUsed },
                  { label: 'Digital Tools', items: teachingMethodology.digitalTools },
                  { label: 'AI Tools', items: teachingMethodology.aiTools },
                  { label: 'Assessment Methods', items: teachingMethodology.assessmentMethods },
                ].map((section) => (
                  <div key={section.label}>
                    <p className="text-xs text-pencil font-mono mb-1.5">{section.label}</p>
                    <div className="flex flex-wrap gap-1">
                      {section.items?.map((item: string) => (
                        <Badge key={item}>{item}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Certifications */}
      {profile.certifications.length > 0 && (
        <>
          <LedgerLine label="Certifications" />
          <Card variant="dossier">
            <CardContent className="p-6 space-y-3">
              {profile.certifications.map((c) => (
                <div key={c.id} className="flex items-center gap-3">
                  <SignatureCheckmark size={16} />
                  <div>
                    <p className="text-sm font-medium text-ink dark:text-paper">{c.name}</p>
                    <p className="text-xs text-pencil font-mono">{c.issuer} &middot; {c.issueDate}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}

      {/* Awards */}
      {profile.awards.length > 0 && (
        <>
          <LedgerLine label="Awards & Recognition" />
          <Card variant="dossier">
            <CardContent className="p-6 space-y-3">
              {profile.awards.map((a) => (
                <div key={a.id} className="flex gap-3">
                  <Award size={18} className="text-honor-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-ink dark:text-paper">{a.name}</p>
                    <p className="text-xs text-pencil font-mono">{a.organization} &middot; {a.year}</p>
                    {a.description && <p className="text-sm text-pencil mt-1">{a.description}</p>}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}

      {/* Publications */}
      {profile.researchPublications.length > 0 && (
        <>
          <LedgerLine label="Research & Publications" />
          <Card variant="dossier">
            <CardContent className="p-6 space-y-3">
              {profile.researchPublications.map((p) => (
                <div key={p.id} className="flex gap-3">
                  <BookOpen size={16} className="text-pencil shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-ink dark:text-paper">{p.title}</p>
                    <p className="text-xs text-pencil font-mono">{p.journal} ({p.year})</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}

      {/* Memberships */}
      {profile.professionalMemberships.length > 0 && (
        <>
          <LedgerLine label="Professional Memberships" />
          <Card variant="dossier">
            <CardContent className="p-6 space-y-3">
              {profile.professionalMemberships.map((m) => (
                <div key={m.id} className="flex items-center gap-2">
                  <Users size={14} className="text-pencil" />
                  <span className="text-sm text-ink dark:text-paper">{m.orgName}</span>
                  <span className="text-xs font-mono text-pencil">&middot; {m.type}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}

      {/* Intro Video */}
      {profile.introVideo?.youtubeUrl && (
        <>
          <LedgerLine label="Introduction Video" />
          <Card variant="dossier">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Video size={18} className="text-pencil" />
                <a href={profile.introVideo.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-marker-red hover:underline">
                  Watch introduction video on YouTube
                </a>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </main>
  )
}
