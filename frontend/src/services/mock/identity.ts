import type { Profile, User, DirectoryFilters, PaginatedResponse } from '@/types'

const mockUser: User = {
  id: '1',
  username: 'jane-okafor',
  email: 'jane.okafor@example.com',
  fullName: 'Jane Okafor',
  gender: 'female',
  country: 'Nigeria',
  state: 'Lagos',
  city: 'Lagos',
  nationality: 'Nigerian',
  languages: ['English', 'Yoruba'],
  mobile: '+234 801 234 5678',
  linkedInUrl: 'https://linkedin.com/in/jane-okafor',
  role: 'teacher',
  joinedAt: '2024-09-15T10:00:00Z',
  socialLinks: [
    { platform: 'Twitter', url: 'https://twitter.com/janeokafor' },
  ],
}

export const mockProfile: Profile = {
  id: '1',
  user: mockUser,
  professionalInfo: {
    designation: 'Senior Biology Teacher',
    institution: 'Lagos International School',
    department: 'Science Department',
    totalTeachingExperience: 12,
    industryExperience: 2,
    areasOfExpertise: ['Molecular Biology', 'Ecology', 'Genetics'],
    subjectsTaught: ['Biology', 'Integrated Science', 'Environmental Science'],
    gradesLevels: ['Grade 10', 'Grade 11', 'Grade 12', 'A-Level'],
    employmentStatus: 'full_time',
  },
  educationalQualifications: [
    {
      id: 'q1',
      degree: 'M.Sc.',
      specialization: 'Molecular Biology',
      institution: 'University of Lagos',
      university: 'University of Lagos',
      yearOfCompletion: 2015,
      grade: 'Distinction',
    },
    {
      id: 'q2',
      degree: 'B.Sc.',
      specialization: 'Biology Education',
      institution: 'University of Ibadan',
      university: 'University of Ibadan',
      yearOfCompletion: 2012,
      grade: 'First Class',
    },
  ],
  teachingMethodology: {
    teachingPhilosophy: 'Every student can master biology with the right scaffolding and relevance to their world.',
    methodologiesUsed: ['Flipped Classroom', 'Inquiry-Based Learning', 'Project-Based Learning', 'Differentiated Instruction'],
    digitalTools: ['Google Classroom', 'Kahoot!', 'Quizlet', 'Padlet'],
    aiTools: ['ChatGPT', 'Perplexity', 'Gamma.app'],
    lmsPlatforms: ['Google Classroom', 'Moodle', 'Schoology'],
    onlineTeachingExperience: '5 years of hybrid and fully online instruction',
    classroomManagementTechniques: ['Positive Reinforcement', 'Restorative Circles', 'Structured Routines'],
    assessmentMethods: ['Formative Assessment', 'Summative Exams', 'Portfolio Assessment', 'Peer Assessment'],
  },
  researchPublications: [
    {
      id: 'r1',
      title: 'Effects of Gamification on Secondary School Biology Performance',
      journal: 'Journal of Science Education',
      year: 2023,
      doi: '10.1234/jse.2023.001',
      researchArea: 'Science Education',
      publicationUrl: 'https://example.com/pub1',
    },
  ],
  sponsoredProjects: [],
  certifications: [
    {
      id: 'c1',
      name: 'Google Certified Educator Level 2',
      issuer: 'Google',
      issueDate: '2023-03-15',
      expiryDate: '2026-03-15',
    },
    {
      id: 'c2',
      name: 'Cambridge International Certificate in Teaching',
      issuer: 'Cambridge Assessment',
      issueDate: '2020-08-01',
    },
  ],
  awards: [
    {
      id: 'a1',
      name: 'Best Teacher of the Year',
      organization: 'Lagos State Ministry of Education',
      year: 2023,
      description: 'Recognized for outstanding contributions to science education',
    },
  ],
  professionalMemberships: [
    {
      id: 'm1',
      orgName: 'Science Teachers Association of Nigeria',
      membershipNo: 'STAN/2020/4582',
      type: 'Full Member',
      validity: '2024-2026',
    },
  ],
  introVideo: {
    youtubeUrl: 'https://youtube.com/watch?v=example',
  },
  visibility: 'published',
  bio: 'Dedicated biology educator with 12 years of experience inspiring the next generation of scientists.',
  completedSections: 8,
  totalSections: 10,
}

const additionalProfiles: Profile[] = [
  {
    ...mockProfile,
    id: '2',
    user: { ...mockUser, id: '2', fullName: 'Emeka Nwachukwu', username: 'emeka-nwachukwu', role: 'teacher' },
    professionalInfo: { ...mockProfile.professionalInfo, designation: 'Mathematics Teacher', institution: 'Abuja Grammar School', totalTeachingExperience: 8, subjectsTaught: ['Mathematics', 'Further Maths'] },
  },
  {
    ...mockProfile,
    id: '3',
    user: { ...mockUser, id: '3', fullName: 'Amara Okafor', username: 'amara-okafor', role: 'teacher' },
    professionalInfo: { ...mockProfile.professionalInfo, designation: 'English Literature Teacher', institution: 'Port Harcourt Academy', totalTeachingExperience: 15, subjectsTaught: ['English', 'Literature in English'] },
  },
  {
    ...mockProfile,
    id: '4',
    user: { ...mockUser, id: '4', fullName: 'Babatunde Adeyemi', username: 'babatunde-adeyemi', role: 'teacher' },
    professionalInfo: { ...mockProfile.professionalInfo, designation: 'Chemistry Teacher', institution: 'Ibadan Science College', totalTeachingExperience: 6, subjectsTaught: ['Chemistry', 'Basic Science'] },
  },
  {
    ...mockProfile,
    id: '5',
    user: { ...mockUser, id: '5', fullName: 'Chioma Eze', username: 'chioma-eze', role: 'teacher' },
    professionalInfo: { ...mockProfile.professionalInfo, designation: 'Physics Teacher', institution: 'Enugu High School', totalTeachingExperience: 10, subjectsTaught: ['Physics', 'Further Physics'] },
  },
  {
    ...mockProfile,
    id: '6',
    user: { ...mockUser, id: '6', fullName: 'David Osei', username: 'david-osei', role: 'moderator' },
    professionalInfo: { ...mockProfile.professionalInfo, designation: 'ICT Coordinator', institution: 'Accra International School', totalTeachingExperience: 9, subjectsTaught: ['Computer Science', 'ICT'] },
  },
]

export function getProfile(username: string): Promise<Profile> {
  const profile = [mockProfile, ...additionalProfiles].find((p) => p.user.username === username)
  return Promise.resolve(profile || mockProfile)
}

export function getMyProfile(): Promise<Profile> {
  return Promise.resolve(mockProfile)
}

export function getCurrentUser(): Promise<User> {
  return Promise.resolve(mockUser)
}

export function searchDirectory(filters: DirectoryFilters): Promise<PaginatedResponse<Profile>> {
  let results = additionalProfiles
  if (filters.query) {
    const q = filters.query.toLowerCase()
    results = results.filter(
      (p) =>
        p.user.fullName.toLowerCase().includes(q) ||
        p.professionalInfo.designation.toLowerCase().includes(q) ||
        p.professionalInfo.institution.toLowerCase().includes(q) ||
        p.professionalInfo.subjectsTaught.some((s) => s.toLowerCase().includes(q)),
    )
  }
  return Promise.resolve({
    data: results.slice(0, filters.perPage || 10),
    total: results.length,
    page: filters.page || 1,
    perPage: filters.perPage || 10,
    totalPages: Math.ceil(results.length / (filters.perPage || 10)),
  })
}

export function updateProfile(data: Partial<Profile>): Promise<Profile> {
  Object.assign(mockProfile, data)
  return Promise.resolve(mockProfile)
}

export function registerUser(data: Partial<User & { password: string }>): Promise<{ user: User; token: string }> {
  return Promise.resolve({
    user: { ...mockUser, ...data, id: 'new-user' },
    token: 'mock-jwt-token',
  })
}

export function loginUser(_email: string, _password: string): Promise<{ user: User; token: string }> {
  return Promise.resolve({ user: mockUser, token: 'mock-jwt-token' })
}
