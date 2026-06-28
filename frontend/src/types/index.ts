// ============================================================
// Guru To Globe — Shared TypeScript Types
// ============================================================

// --- User & Profile (Module A) ---

export interface User {
  id: string
  username: string
  email: string
  fullName: string
  profilePhoto?: string
  gender?: string
  dateOfBirth?: string
  country?: string
  state?: string
  city?: string
  nationality?: string
  languages: string[]
  mobile?: string
  linkedInUrl?: string
  personalWebsite?: string
  socialLinks: { platform: string; url: string }[]
  role: UserRole
  joinedAt: string
}

export type UserRole = 'teacher' | 'moderator' | 'admin' | 'super_admin'

export interface ProfessionalInfo {
  designation: string
  institution: string
  department?: string
  totalTeachingExperience: number
  industryExperience?: number
  areasOfExpertise: string[]
  subjectsTaught: string[]
  gradesLevels: string[]
  employmentStatus: 'full_time' | 'part_time' | 'contract' | 'retired'
}

export interface EducationalQualification {
  id: string
  degree: string
  specialization: string
  institution: string
  university: string
  yearOfCompletion: number
  grade?: string
}

export interface TeachingMethodology {
  teachingPhilosophy?: string
  methodologiesUsed: string[]
  digitalTools: string[]
  aiTools: string[]
  lmsPlatforms: string[]
  onlineTeachingExperience?: string
  classroomManagementTechniques: string[]
  assessmentMethods: string[]
}

export interface ResearchPublication {
  id: string
  title: string
  journal: string
  year: number
  doi?: string
  researchArea: string
  publicationUrl?: string
}

export interface SponsoredProject {
  id: string
  title: string
  fundingAgency: string
  amount: number
  duration: string
  role: string
  description: string
  status: 'ongoing' | 'completed' | 'applied'
}

export interface Certification {
  id: string
  name: string
  issuer: string
  issueDate: string
  expiryDate?: string
  certificateFile?: string
}

export interface Award {
  id: string
  name: string
  organization: string
  year: number
  description?: string
}

export interface ProfessionalMembership {
  id: string
  orgName: string
  membershipNo?: string
  type: string
  validity?: string
}

export interface IntroVideo {
  youtubeUrl?: string
  vimeoUrl?: string
  directUpload?: string
}

export interface Profile {
  id: string
  user: User
  professionalInfo: ProfessionalInfo | null
  educationalQualifications: EducationalQualification[]
  teachingMethodology: TeachingMethodology | null
  researchPublications: ResearchPublication[]
  sponsoredProjects: SponsoredProject[]
  certifications: Certification[]
  awards: Award[]
  professionalMemberships: ProfessionalMembership[]
  introVideo?: IntroVideo
  visibility: 'private' | 'published'
  bio?: string
  completedSections: number
  totalSections: number
}

// --- Community (Module B) ---

export interface Forum {
  id: string
  title: string
  type: 'discussion' | 'qa'
  groupId?: string
  createdBy: string
  postCount: number
  lastActivity: string
  createdAt: string
}

export interface ForumPost {
  id: string
  forumId: string
  parentPostId?: string
  authorName?: string
  authorPhoto?: string
  body: string
  likesCount?: number
  isLiked?: boolean
  isPinned: boolean
  replyCount: number
  createdAt: string
  updatedAt?: string
}

export interface Group {
  id: string
  name: string
  type: 'subject' | 'school' | 'region'
  description: string
  visibility: 'public' | 'private'
  memberCount: number
  createdBy: string
  coverPhoto?: string
}

export interface Message {
  id: string
  sender: Pick<User, 'id' | 'fullName' | 'profilePhoto'>
  recipientId?: string
  groupId?: string
  body: string
  messageType: 'text' | 'image' | 'file'
  fileUrl?: string
  sentAt: string
  readAt?: string
}

export interface ConversationSummary {
  conversationWith?: string
  fullName?: string
  profilePhoto?: string
  lastMessageAt?: string
  lastMessageBody?: string
  messageType?: string
  groupId?: string
  groupName?: string
}

export interface ConversationsResponse {
  direct: ConversationSummary[]
  group: ConversationSummary[]
}

export interface Announcement {
  id: string
  title: string
  body: string
  audience: 'all' | 'group' | 'role'
  publishedBy: string
  publishedAt: string
  priority: 'low' | 'normal' | 'high'
}

// --- Learning (Module C) ---

export type ResourceType = 'ppt' | 'pdf' | 'worksheet' | 'video' | 'doc'

export interface Resource {
  id: string
  title: string
  description: string
  fileUrl: string
  thumbnailUrl?: string
  type: ResourceType
  subject: string
  gradeLevel: string
  tags: string[]
  downloadsCount: number
  ownerName?: string
  createdAt: string
}

export interface LessonPlan {
  id: string
  title: string
  subject: string
  gradeLevel: string
  curriculumMappings: string | { standard: string; description: string }[]
  body: string
  status: 'draft' | 'published'
  ownerName?: string
  createdAt: string
  updatedAt: string
}

export type EventType = 'webinar' | 'workshop' | 'conference'

export interface Event {
  id: string
  title: string
  type: EventType
  description: string
  startsAt: string
  endsAt: string
  recordingUrl?: string
  hostName?: string
  capacity: number
  registeredCount: number
  isRegistered?: boolean
  certificateTemplateId?: string
}

export interface PdCourse {
  id: string
  title: string
  description: string
  provider: string
  durationHours: number
  tags: string[]
  enrolledCount: number
  isEnrolled?: boolean
  enrollmentStatus?: 'enrolled' | 'in_progress' | 'completed'
}

export interface KbArticle {
  id: string
  title: string
  body: string
  category: string
  tags: string[]
  publishedAt: string
}

// --- Recognition (Module D) ---

export interface Badge {
  id: string
  name: string
  description: string
  category: string
  iconUrl?: string
  criteriaType: string
  earned?: boolean
  earnedAt?: string
}

export interface PointsEntry {
  id: string
  actionType: string
  points: number
  createdAt: string
}

export interface LeaderboardEntry {
  rank: number
  id: string
  fullName: string
  profilePhoto?: string
  points: number
  badgeCount: number
}

// --- Administration (Module E) ---

export interface AdminUser {
  id: string
  fullName: string
  email: string
  role: UserRole
  status: 'active' | 'suspended' | 'pending'
  joinedAt: string
  lastLogin?: string
}

export interface ReportSnapshot {
  id: string
  reportType: string
  periodStart: string
  periodEnd: string
  data: Record<string, unknown>
  generatedAt: string
}

export type SystemSetting = Record<string, string>

// --- Support (Module F) ---

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high'

export interface SupportTicket {
  id: string
  subject: string
  body: string
  status: TicketStatus
  priority: TicketPriority
  userName?: string
  messageCount: number
  createdAt: string
  updatedAt?: string
}

export interface TicketMessage {
  id: string
  ticketId: string
  userName?: string
  body: string
  createdAt: string
}

export interface ChatSession {
  id: string
  status: 'waiting' | 'active' | 'closed'
  user: Pick<User, 'id' | 'fullName'>
  assignedAgent?: Pick<User, 'id' | 'fullName'>
  startedAt: string
  endedAt?: string
}

export interface ChatMessage {
  id: string
  sessionId: string
  sender: Pick<User, 'id' | 'fullName'>
  body: string
  createdAt: string
}

// --- Pagination & Filters ---

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export interface DirectoryItem {
  id: string
  username: string
  fullName: string
  profilePhoto?: string
  country?: string
  state?: string
  city?: string
  bio?: string
  designation?: string
  institution?: string
  subjectsTaught?: string[]
  areasOfExpertise?: string[]
  joinedAt: string
}

export interface DirectoryFilters {
  query?: string
  subject?: string
  country?: string
  state?: string
  city?: string
  institution?: string
  minExperience?: number
  maxExperience?: number
  qualification?: string
  methodology?: string
  language?: string
  availability?: string
  page?: number
  perPage?: number
}
