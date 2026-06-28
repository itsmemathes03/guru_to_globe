import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, Textarea, Select, Card, CardContent, LedgerLine, SignatureCheckmark } from '@/components/ui'
import { registerUser } from '@/services'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const STEPS = [
  'Basic Information',
  'Professional Info',
  'Qualifications',
  'Teaching Methodology',
  'Research & Publications',
  'Projects & Grants',
  'Certifications',
  'Awards',
  'Memberships',
  'Introduction Video',
]

const EMPLOYMENT_OPTIONS = [
  { value: 'full_time', label: 'Full Time' },
  { value: 'part_time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'retired', label: 'Retired' },
]

const COUNTRY_OPTIONS = [
  { value: 'Nigeria', label: 'Nigeria' },
  { value: 'Kenya', label: 'Kenya' },
  { value: 'Ghana', label: 'Ghana' },
  { value: 'South Africa', label: 'South Africa' },
  { value: 'India', label: 'India' },
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'United States', label: 'United States' },
  { value: 'Canada', label: 'Canada' },
  { value: 'Australia', label: 'Australia' },
]

export default function RegistrationWizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    country: '', state: '', city: '', mobile: '', linkedInUrl: '',
    designation: '', institution: '', department: '', totalTeachingExperience: 0,
    subjectsTaught: '', gradesLevels: '', employmentStatus: 'full_time',
    degree: '', specialization: '', university: '', yearOfCompletion: '',
    teachingPhilosophy: '', methodologies: '', digitalTools: '', aiTools: '',
    researchTitle: '', researchJournal: '', researchYear: '',
    projectTitle: '', projectAgency: '', projectAmount: '',
    certificationName: '', certificationIssuer: '', certificationYear: '',
    awardName: '', awardOrg: '', awardYear: '',
    membershipOrg: '', membershipType: '',
    youtubeUrl: '',
  })
  const [passwordError, setPasswordError] = useState('')

  const isLastStep = step === STEPS.length - 1

  function updateField(field: string, value: string | number) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function validateStep(): boolean {
    if (step === 0) {
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.password.trim()) {
        setError('Please fill in all required fields.')
        return false
      }
      if (formData.password !== formData.confirmPassword) {
        setPasswordError('Passwords do not match.')
        return false
      }
      if (formData.password.length < 6) {
        setPasswordError('Password must be at least 6 characters.')
        return false
      }
    }
    setError('')
    setPasswordError('')
    return true
  }

  async function handleNext() {
    if (!validateStep()) return

    if (isLastStep) {
      setLoading(true)
      setError('')
      try {
        await registerUser(formData)
        navigate('/dashboard')
      } catch (err: any) {
        setError(err?.message || 'Registration failed. Please try again.')
      } finally {
        setLoading(false)
      }
    } else {
      setStep((s) => Math.min(s + 1, STEPS.length - 1))
    }
  }

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <Input id="fullName" label="Full Name *" value={formData.fullName} onChange={(e) => updateField('fullName', e.target.value)} placeholder="e.g. Jane Okafor" />
            <Input id="email" label="Email *" type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="you@school.edu" />
            <Select id="country" label="Country" value={formData.country} options={COUNTRY_OPTIONS} onChange={(e) => updateField('country', e.target.value)} placeholder="Select country" />
            <div className="grid grid-cols-2 gap-4">
              <Input id="state" label="State/Region" value={formData.state} onChange={(e) => updateField('state', e.target.value)} />
              <Input id="city" label="City" value={formData.city} onChange={(e) => updateField('city', e.target.value)} />
            </div>
            <Input id="mobile" label="Mobile Number" value={formData.mobile} onChange={(e) => updateField('mobile', e.target.value)} placeholder="+234 801 234 5678" />
            <Input id="linkedin" label="LinkedIn URL (optional)" value={formData.linkedInUrl} onChange={(e) => updateField('linkedInUrl', e.target.value)} />
            <Input id="password" label="Password *" type="password" value={formData.password} onChange={(e) => { setPasswordError(''); updateField('password', e.target.value); }} />
            <Input id="confirmPassword" label="Confirm Password *" type="password" value={formData.confirmPassword} onChange={(e) => { setPasswordError(''); updateField('confirmPassword', e.target.value); }} />
            {passwordError && <p className="text-sm text-marker-red">{passwordError}</p>}
          </div>
        )
      case 1:
        return (
          <div className="space-y-4">
            <Input id="designation" label="Designation *" value={formData.designation} onChange={(e) => updateField('designation', e.target.value)} placeholder="e.g. Senior Biology Teacher" />
            <Input id="institution" label="Institution *" value={formData.institution} onChange={(e) => updateField('institution', e.target.value)} placeholder="e.g. Lagos International School" />
            <Input id="department" label="Department" value={formData.department} onChange={(e) => updateField('department', e.target.value)} />
            <div className="grid grid-cols-2 gap-4">
              <Input id="experience" label="Teaching Experience (years)" type="number" value={formData.totalTeachingExperience} onChange={(e) => updateField('totalTeachingExperience', Number(e.target.value))} />
              <Select id="employment" label="Employment Status" value={formData.employmentStatus} options={EMPLOYMENT_OPTIONS} onChange={(e) => updateField('employmentStatus', e.target.value)} />
            </div>
            <Textarea id="subjects" label="Subjects Taught (comma separated)" value={formData.subjectsTaught} onChange={(e) => updateField('subjectsTaught', e.target.value)} placeholder="Biology, Chemistry, Physics" />
            <Textarea id="grades" label="Grades/Levels (comma separated)" value={formData.gradesLevels} onChange={(e) => updateField('gradesLevels', e.target.value)} placeholder="Grade 10, Grade 11, A-Level" />
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add your highest educational qualification. You can add more after registration.</p>
            <Input id="degree" label="Degree *" value={formData.degree} onChange={(e) => updateField('degree', e.target.value)} placeholder="e.g. M.Sc. Molecular Biology" />
            <Input id="specialization" label="Specialization" value={formData.specialization} onChange={(e) => updateField('specialization', e.target.value)} />
            <Input id="university" label="University *" value={formData.university} onChange={(e) => updateField('university', e.target.value)} placeholder="e.g. University of Lagos" />
            <Select id="yearOfCompletion" label="Year of Completion" value={formData.yearOfCompletion} options={Array.from({ length: 30 }, (_, i) => ({ value: String(2026 - i), label: String(2026 - i) }))} onChange={(e) => updateField('yearOfCompletion', e.target.value)} placeholder="Select year" />
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <Textarea id="teachingPhilosophy" label="Teaching Philosophy" value={formData.teachingPhilosophy} onChange={(e) => updateField('teachingPhilosophy', e.target.value)} placeholder="Briefly describe your teaching philosophy..." />
            <Textarea id="methodologies" label="Methodologies Used (comma separated)" value={formData.methodologies} onChange={(e) => updateField('methodologies', e.target.value)} placeholder="Flipped Classroom, Project-Based Learning" />
            <div className="grid grid-cols-2 gap-4">
              <Textarea id="digitalTools" label="Digital Tools" value={formData.digitalTools} onChange={(e) => updateField('digitalTools', e.target.value)} placeholder="Google Classroom, Kahoot!" />
              <Textarea id="aiTools" label="AI Tools" value={formData.aiTools} onChange={(e) => updateField('aiTools', e.target.value)} placeholder="ChatGPT, Perplexity" />
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add a research publication (optional). You can add more after registration.</p>
            <Input id="researchTitle" label="Publication Title" value={formData.researchTitle} onChange={(e) => updateField('researchTitle', e.target.value)} />
            <Input id="researchJournal" label="Journal" value={formData.researchJournal} onChange={(e) => updateField('researchJournal', e.target.value)} />
            <Input id="researchYear" label="Year" type="number" value={formData.researchYear} onChange={(e) => updateField('researchYear', e.target.value)} />
          </div>
        )
      case 5:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add a sponsored project or grant (optional).</p>
            <Input id="projectTitle" label="Project Title" value={formData.projectTitle} onChange={(e) => updateField('projectTitle', e.target.value)} />
            <Input id="projectAgency" label="Funding Agency" value={formData.projectAgency} onChange={(e) => updateField('projectAgency', e.target.value)} />
            <Input id="projectAmount" label="Amount" type="number" value={formData.projectAmount} onChange={(e) => updateField('projectAmount', e.target.value)} />
          </div>
        )
      case 6:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add a certification (optional).</p>
            <Input id="certificationName" label="Certification Name" value={formData.certificationName} onChange={(e) => updateField('certificationName', e.target.value)} />
            <Input id="certificationIssuer" label="Issuer" value={formData.certificationIssuer} onChange={(e) => updateField('certificationIssuer', e.target.value)} />
            <Input id="certificationYear" label="Year" type="number" value={formData.certificationYear} onChange={(e) => updateField('certificationYear', e.target.value)} />
          </div>
        )
      case 7:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add an award or achievement (optional).</p>
            <Input id="awardName" label="Award Name" value={formData.awardName} onChange={(e) => updateField('awardName', e.target.value)} />
            <Input id="awardOrg" label="Organization" value={formData.awardOrg} onChange={(e) => updateField('awardOrg', e.target.value)} />
            <Input id="awardYear" label="Year" type="number" value={formData.awardYear} onChange={(e) => updateField('awardYear', e.target.value)} />
          </div>
        )
      case 8:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Add a professional membership (optional).</p>
            <Input id="membershipOrg" label="Organization Name" value={formData.membershipOrg} onChange={(e) => updateField('membershipOrg', e.target.value)} />
            <Input id="membershipType" label="Membership Type" value={formData.membershipType} onChange={(e) => updateField('membershipType', e.target.value)} placeholder="e.g. Full Member" />
          </div>
        )
      case 9:
        return (
          <div className="space-y-4">
            <p className="text-sm text-pencil">Share an introduction video (optional).</p>
            <Input id="youtubeUrl" label="YouTube Video URL" value={formData.youtubeUrl} onChange={(e) => updateField('youtubeUrl', e.target.value)} placeholder="https://youtube.com/watch?v=..." />
          </div>
        )
    }
  }

  return (
    <main className="min-h-screen bg-paper dark:bg-ink flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardContent className="p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-display font-semibold text-ink dark:text-paper">Create Your Profile</h1>
            <span className="text-xs font-mono text-pencil">Step {step + 1} of {STEPS.length}</span>
          </div>

          <div className="flex items-center gap-1 mb-6" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={STEPS.length}>
            {STEPS.map((_, i) => (
              <div key={i} className="flex-1 h-1 rounded-full" style={{ backgroundColor: i <= step ? '#D6473F' : 'var(--color-ink-10, #e5e5e5)' }} />
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Registration steps">
            {STEPS.map((s, i) => (
              <button
                key={s}
                role="tab"
                aria-selected={i === step}
                onClick={() => setStep(i)}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-mono transition-colors ${
                  i === step
                    ? 'bg-marker-red/10 text-marker-red'
                    : i < step
                      ? 'text-chalkboard'
                      : 'text-pencil'
                }`}
              >
                {i < step && <SignatureCheckmark size={12} />}
                {s}
              </button>
            ))}
          </div>

          <LedgerLine label={STEPS[step]} />

          <div className="mt-4 min-h-[280px]">
            {renderStep()}
            {error && <p className="text-sm text-marker-red mt-2" role="alert">{error}</p>}
          </div>

          <div className="flex items-center justify-between mt-8 pt-4 border-t border-ink/10 dark:border-paper/10">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(s - 1, 0))}
              disabled={step === 0}
            >
              <ChevronLeft size={16} /> Back
            </Button>

            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => navigate('/login')}>Save Draft</Button>
              <Button onClick={handleNext} loading={loading}>
                {isLastStep ? 'Complete Registration' : 'Continue'}
                {!isLastStep && <ChevronRight size={16} />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
