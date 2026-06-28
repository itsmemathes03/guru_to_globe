import type { Resource, LessonPlan, Event, PdCourse, KbArticle } from '@/types'

export const mockResources: Resource[] = [
  { id: 'r1', title: 'Cell Division: Mitosis & Meiosis', description: 'Complete lesson presentation with diagrams, animations, and assessment questions.', fileUrl: '#', type: 'ppt', subject: 'Biology', gradeLevel: 'Grade 11', tags: ['cell-biology', 'genetics', 'mitosis'], downloadsCount: 234, owner: { id: '1', fullName: 'Jane Okafor' }, createdAt: '2026-04-10T10:00:00Z' },
  { id: 'r2', title: 'Chemical Bonding Worksheet Pack', description: 'Practice worksheets covering ionic, covalent, and metallic bonding with answer keys.', fileUrl: '#', type: 'worksheet', subject: 'Chemistry', gradeLevel: 'Grade 10', tags: ['bonding', 'chemical-reactions'], downloadsCount: 187, owner: { id: '4', fullName: 'Babatunde Adeyemi' }, createdAt: '2026-03-15T10:00:00Z' },
  { id: 'r3', title: 'Introduction to Calculus Video Series', description: 'Six-part video series covering limits, derivatives, and basic integration.', fileUrl: '#', type: 'video', subject: 'Mathematics', gradeLevel: 'Grade 12', tags: ['calculus', 'derivatives', 'limits'], downloadsCount: 312, owner: { id: '2', fullName: 'Emeka Nwachukwu' }, createdAt: '2026-05-01T10:00:00Z' },
  { id: 'r4', title: 'Shakespeare\'s Macbeth Study Guide', description: 'Comprehensive study guide with character analysis, themes, and exam preparation questions.', fileUrl: '#', type: 'pdf', subject: 'English Literature', gradeLevel: 'Grade 11', tags: ['shakespeare', 'macbeth', 'drama'], downloadsCount: 156, owner: { id: '3', fullName: 'Amara Okafor' }, createdAt: '2026-02-20T10:00:00Z' },
  { id: 'r5', title: 'Newton\'s Laws Lab Manual', description: 'Hands-on laboratory activities demonstrating Newton\'s three laws of motion.', fileUrl: '#', type: 'doc', subject: 'Physics', gradeLevel: 'Grade 10', tags: ['mechanics', 'forces', 'motion'], downloadsCount: 98, owner: { id: '5', fullName: 'Chioma Eze' }, createdAt: '2026-01-10T10:00:00Z' },
]

export const mockLessonPlans: LessonPlan[] = [
  { id: 'lp1', title: 'Photosynthesis: Energy from Sunlight', subject: 'Biology', gradeLevel: 'Grade 11', curriculumMappings: [{ standard: 'NGSS HS-LS1-5', description: 'Use a model to illustrate how photosynthesis transforms light energy' }], body: '## Learning Objectives\n- Explain the overall equation for photosynthesis\n- Identify the structures involved in photosynthesis\n- Describe the light-dependent and light-independent reactions\n\n## Materials\n- Whiteboard/chart paper\n- Colored markers\n- Leaf specimens\n- Microscopes\n\n## Lesson Flow\n1. **Hook (5 min):** Show time-lapse video of a plant growing\n2. **Direct Instruction (15 min):** Lecture with diagram of chloroplast\n3. **Guided Practice (15 min):** Label photosynthesis diagram\n4. **Lab Activity (20 min):** Leaf chromatography experiment\n5. **Assessment (10 min):** Exit ticket with 3 key questions', status: 'published', owner: { id: '1', fullName: 'Jane Okafor' }, createdAt: '2026-05-10T10:00:00Z', updatedAt: '2026-05-12T14:00:00Z' },
  { id: 'lp2', title: 'Quadratic Equations: From Theory to Application', subject: 'Mathematics', gradeLevel: 'Grade 10', curriculumMappings: [{ standard: 'CCSS.MATH.HSA-REI.B.4', description: 'Solve quadratic equations in one variable' }], body: '## Learning Objectives\n- Solve quadratic equations by factoring\n- Use the quadratic formula\n- Apply quadratics to real-world problems', status: 'draft', owner: { id: '2', fullName: 'Emeka Nwachukwu' }, createdAt: '2026-06-01T10:00:00Z', updatedAt: '2026-06-02T09:00:00Z' },
]

export const mockEvents: Event[] = [
  { id: 'e1', title: 'Effective Classroom Management in the Digital Age', type: 'webinar', description: 'Learn strategies for maintaining engagement and discipline in hybrid and online learning environments.', startsAt: '2026-07-15T15:00:00Z', endsAt: '2026-07-15T16:30:00Z', host: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, capacity: 100, registeredCount: 67, certificateTemplateId: 'ct1' },
  { id: 'e2', title: 'AI Tools for Lesson Planning Workshop', type: 'workshop', description: 'Hands-on workshop exploring ChatGPT, Perplexity, and other AI tools to accelerate lesson planning.', startsAt: '2026-07-20T10:00:00Z', endsAt: '2026-07-20T13:00:00Z', host: { id: '3', fullName: 'Amara Okafor', profilePhoto: undefined }, capacity: 50, registeredCount: 45 },
  { id: 'e3', title: 'National Science Teachers Conference 2026', type: 'conference', description: 'Three-day conference featuring keynote speakers, breakout sessions, and networking opportunities.', startsAt: '2026-08-10T09:00:00Z', endsAt: '2026-08-12T17:00:00Z', host: { id: '6', fullName: 'David Osei', profilePhoto: undefined }, capacity: 500, registeredCount: 234 },
]

export const mockCourses: PdCourse[] = [
  { id: 'pd1', title: 'Differentiated Instruction in Mixed-Ability Classrooms', description: 'Learn how to design lessons that reach every student regardless of their starting level.', provider: 'Teacher Development Institute', durationHours: 12, tags: ['pedagogy', 'inclusion'], enrolledCount: 89 },
  { id: 'pd2', title: 'Assessment Design for Deeper Learning', description: 'Move beyond multiple-choice to assessments that truly measure understanding.', provider: 'National Education Association', durationHours: 8, tags: ['assessment', 'pedagogy'], enrolledCount: 145 },
  { id: 'pd3', title: 'Introduction to Educational Technology', description: 'Build your edtech toolkit with the latest digital tools and platforms.', provider: 'EdTech Alliance', durationHours: 16, tags: ['edtech', 'digital-tools'], enrolledCount: 203 },
]

export const mockKbArticles: KbArticle[] = [
  { id: 'k1', title: 'Getting Started with Guru To Globe', body: 'Welcome to Guru To Globe! This guide will help you set up your professional profile, connect with other educators, and explore resources.', category: 'Guides', tags: ['onboarding', 'profile'], publishedAt: '2026-01-01T10:00:00Z' },
  { id: 'k2', title: 'How to Create an Effective Teacher Profile', body: 'Your profile is your professional identity. Include a professional photo, detailed experience, and your teaching philosophy to stand out.', category: 'Guides', tags: ['profile', 'visibility'], publishedAt: '2026-01-05T10:00:00Z' },
  { id: 'k3', title: 'Best Practices for Online Discussion Facilitation', body: 'Learn how to foster meaningful discussions in your virtual classroom using proven facilitation techniques.', category: 'Best Practices', tags: ['discussion', 'online-teaching'], publishedAt: '2026-02-10T10:00:00Z' },
  { id: 'k4', title: 'Frequently Asked Questions About Certification', body: 'Answers to common questions about professional development certificates, verification, and sharing.', category: 'FAQs', tags: ['certification', 'pd'], publishedAt: '2026-03-01T10:00:00Z' },
  { id: 'k5', title: 'Data Privacy and Security Guidelines', body: 'Understanding how your data is protected on Guru To Globe and your rights under applicable privacy laws.', category: 'Policy', tags: ['privacy', 'security', 'gdpr'], publishedAt: '2026-01-15T10:00:00Z' },
]

export function getResources(): Promise<Resource[]> { return Promise.resolve(mockResources) }

export function getLessonPlans(): Promise<LessonPlan[]> { return Promise.resolve(mockLessonPlans) }

export function getEvents(): Promise<Event[]> { return Promise.resolve(mockEvents) }

export function getCourses(): Promise<PdCourse[]> { return Promise.resolve(mockCourses) }

export function getKbArticles(): Promise<KbArticle[]> { return Promise.resolve(mockKbArticles) }

export function registerForEvent(eventId: string): Promise<void> {
  const event = mockEvents.find((e) => e.id === eventId)
  if (event) {
    event.isRegistered = true
    event.registeredCount++
  }
  return Promise.resolve()
}
