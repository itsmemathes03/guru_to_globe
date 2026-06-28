import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { Button, Input, Textarea, Card, CardContent, LedgerLine, Skeleton, SignatureCheckmark, EmptyState } from '@/components/ui'
import { getProfile, updateProfile } from '@/services'
import { Save } from 'lucide-react'

const SECTIONS = [
  'Basic Information',
  'Professional Information',
  'Educational Qualifications',
  'Teaching Methodology',
  'Research & Publications',
  'Sponsored Projects',
  'Certifications',
  'Awards',
  'Professional Memberships',
  'Introduction Video',
]

export default function ProfileEdit() {
  const { username } = useParams()
  const [activeSection, setActiveSection] = useState(0)
  const [saved, setSaved] = useState(false)

  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['profile', username],
    queryFn: () => getProfile(username || 'me'),
  })

  const saveMutation = useMutation({
    mutationFn: (data: any) => updateProfile(data),
    onSuccess: () => {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    },
  })

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-96" />
      </div>
    )
  }

  if (isError || !profile) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <EmptyState title="Could not load profile" message="Please try again later." />
      </div>
    )
  }

  async function handleSave(formData: any) {
    saveMutation.mutate(formData)
  }

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Edit Profile</h1>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="flex items-center gap-1 text-sm text-chalkboard"><SignatureCheckmark size={14} /> Saved</span>
          )}
          {saveMutation.isError && (
            <span className="text-sm text-marker-red">Save failed. Try again.</span>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <Card className="lg:w-56 shrink-0 h-fit">
          <CardContent className="p-3 space-y-1">
            {SECTIONS.map((s, i) => (
              <button
                key={s}
                onClick={() => setActiveSection(i)}
                className={`w-full text-left px-3 py-2 rounded-radius-md text-sm transition-colors ${
                  i === activeSection
                    ? 'bg-ink/5 dark:bg-paper/10 text-ink dark:text-paper font-medium'
                    : 'text-pencil hover:text-ink dark:hover:text-paper'
                }`}
              >
                <span className="font-mono text-xs mr-2">{(i + 1).toString().padStart(2, '0')}</span>
                {s}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardContent className="p-6">
            <LedgerLine label={SECTIONS[activeSection]} />

            <form className="mt-4 space-y-4" onSubmit={(e) => { e.preventDefault(); handleSave(profile); }}>
              {activeSection === 0 && (
                <>
                  <Input id="fullName" label="Full Name" defaultValue={profile.user.fullName} />
                  <Input id="email" label="Email" type="email" defaultValue={profile.user.email} />
                  <Input id="phone" label="Mobile" defaultValue={profile.user.mobile} />
                  <Input id="linkedin" label="LinkedIn URL" defaultValue={profile.user.linkedInUrl} />
                  <Input id="website" label="Personal Website" defaultValue={profile.user.personalWebsite} />
                </>
              )}
              {activeSection === 1 && (
                <>
                  <Input id="designation" label="Designation" defaultValue={profile.professionalInfo.designation} />
                  <Input id="institution" label="Institution" defaultValue={profile.professionalInfo.institution} />
                  <Input id="department" label="Department" defaultValue={profile.professionalInfo.department} />
                  <Input id="experience" label="Years of Teaching Experience" type="number" defaultValue={profile.professionalInfo.totalTeachingExperience} />
                  <Textarea id="subjects" label="Subjects Taught (comma separated)" defaultValue={profile.professionalInfo.subjectsTaught.join(', ')} />
                  <Textarea id="grades" label="Grades/Levels (comma separated)" defaultValue={profile.professionalInfo.gradesLevels.join(', ')} />
                  <Textarea id="bio" label="Professional Bio" defaultValue={profile.bio} rows={4} />
                </>
              )}
              {activeSection === 2 && (
                <>
                  {profile.educationalQualifications.map((q, i) => (
                    <div key={q.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Qualification {i + 1}</p>
                      <Input id={`degree-${i}`} label="Degree" defaultValue={q.degree} />
                      <Input id={`specialization-${i}`} label="Specialization" defaultValue={q.specialization} />
                      <Input id={`institution-${i}`} label="Institution" defaultValue={q.institution} />
                      <Input id={`year-${i}`} label="Year of Completion" type="number" defaultValue={q.yearOfCompletion} />
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" type="button">+ Add Qualification</Button>
                </>
              )}
              {activeSection === 3 && (
                <>
                  <Textarea id="philosophy" label="Teaching Philosophy" defaultValue={profile.teachingMethodology.teachingPhilosophy} rows={3} />
                  <Textarea id="methodologies" label="Methodologies Used" defaultValue={profile.teachingMethodology.methodologiesUsed.join(', ')} />
                  <Textarea id="digitalTools" label="Digital Tools" defaultValue={profile.teachingMethodology.digitalTools.join(', ')} />
                  <Textarea id="aiTools" label="AI Tools" defaultValue={profile.teachingMethodology.aiTools.join(', ')} />
                  <Textarea id="lms" label="LMS Platforms" defaultValue={profile.teachingMethodology.lmsPlatforms.join(', ')} />
                  <Textarea id="assessment" label="Assessment Methods" defaultValue={profile.teachingMethodology.assessmentMethods.join(', ')} />
                </>
              )}
              {activeSection === 4 && (
                <>
                  {profile.researchPublications.length > 0 ? profile.researchPublications.map((r, i) => (
                    <div key={r.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Publication {i + 1}</p>
                      <Input id={`pub-title-${i}`} label="Title" defaultValue={r.title} />
                      <Input id={`pub-journal-${i}`} label="Journal" defaultValue={r.journal} />
                      <Input id={`pub-year-${i}`} label="Year" type="number" defaultValue={r.year} />
                      <Input id={`pub-doi-${i}`} label="DOI" defaultValue={r.doi} />
                    </div>
                  )) : <p className="text-sm text-pencil">No publications yet. Add your first research publication.</p>}
                  <Button variant="ghost" size="sm" type="button">+ Add Publication</Button>
                </>
              )}
              {activeSection === 5 && (
                <>
                  {profile.sponsoredProjects.length > 0 ? profile.sponsoredProjects.map((p, i) => (
                    <div key={p.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Project {i + 1}</p>
                      <Input id={`proj-title-${i}`} label="Title" defaultValue={p.title} />
                      <Input id={`proj-agency-${i}`} label="Funding Agency" defaultValue={p.fundingAgency} />
                      <Input id={`proj-amount-${i}`} label="Amount" defaultValue={p.amount} />
                    </div>
                  )) : <p className="text-sm text-pencil">No sponsored projects yet.</p>}
                  <Button variant="ghost" size="sm" type="button">+ Add Project</Button>
                </>
              )}
              {activeSection === 6 && (
                <>
                  {profile.certifications.length > 0 ? profile.certifications.map((c, i) => (
                    <div key={c.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Certification {i + 1}</p>
                      <Input id={`cert-name-${i}`} label="Name" defaultValue={c.name} />
                      <Input id={`cert-issuer-${i}`} label="Issuer" defaultValue={c.issuer} />
                      <Input id={`cert-issue-${i}`} label="Issue Date" type="date" defaultValue={c.issueDate} />
                      {c.expiryDate && <Input id={`cert-expiry-${i}`} label="Expiry Date" type="date" defaultValue={c.expiryDate} />}
                    </div>
                  )) : <p className="text-sm text-pencil">No certifications yet.</p>}
                  <Button variant="ghost" size="sm" type="button">+ Add Certification</Button>
                </>
              )}
              {activeSection === 7 && (
                <>
                  {profile.awards.length > 0 ? profile.awards.map((a, i) => (
                    <div key={a.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Award {i + 1}</p>
                      <Input id={`award-name-${i}`} label="Name" defaultValue={a.name} />
                      <Input id={`award-org-${i}`} label="Organization" defaultValue={a.organization} />
                      <Input id={`award-year-${i}`} label="Year" type="number" defaultValue={a.year} />
                    </div>
                  )) : <p className="text-sm text-pencil">No awards yet.</p>}
                  <Button variant="ghost" size="sm" type="button">+ Add Award</Button>
                </>
              )}
              {activeSection === 8 && (
                <>
                  {profile.professionalMemberships.length > 0 ? profile.professionalMemberships.map((m, i) => (
                    <div key={m.id} className="p-3 bg-ink/5 dark:bg-paper/5 rounded-radius-md space-y-2">
                      <p className="text-xs font-mono text-pencil">Membership {i + 1}</p>
                      <Input id={`mem-org-${i}`} label="Organization" defaultValue={m.orgName} />
                      <Input id={`mem-no-${i}`} label="Membership No." defaultValue={m.membershipNo} />
                      <Input id={`mem-type-${i}`} label="Type" defaultValue={m.type} />
                    </div>
                  )) : <p className="text-sm text-pencil">No professional memberships yet.</p>}
                  <Button variant="ghost" size="sm" type="button">+ Add Membership</Button>
                </>
              )}
              {activeSection === 9 && (
                <div className="space-y-4">
                  <Input id="youtube" label="YouTube Video URL" defaultValue={profile.introVideo?.youtubeUrl || ''} placeholder="https://youtube.com/watch?v=..." />
                  <Input id="vimeo" label="Vimeo Video URL" defaultValue={profile.introVideo?.vimeoUrl || ''} placeholder="https://vimeo.com/..." />
                </div>
              )}

              <div className="flex items-center justify-between mt-8 pt-4 border-t border-ink/10 dark:border-paper/10">
                <Button variant="ghost" type="button" onClick={() => setActiveSection((s) => Math.max(s - 1, 0))} disabled={activeSection === 0}>
                  Previous Section
                </Button>
                <Button type="submit" loading={saveMutation.isPending}>
                  <Save size={16} /> Save Changes
                </Button>
                <Button variant="ghost" type="button" onClick={() => setActiveSection((s) => Math.min(s + 1, SECTIONS.length - 1))} disabled={activeSection === SECTIONS.length - 1}>
                  Next Section
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
