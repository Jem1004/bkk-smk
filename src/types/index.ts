// Company types
export interface Company {
  id: string
  name: string
  logo: string
  description: string
  website?: string
  address: string
  phone: string
  email: string
}

// Job related types
export interface Job {
  id: string
  title: string
  company: Company
  location: string
  type: 'full-time' | 'part-time' | 'contract' | 'internship'
  category?: string
  salary?: string
  description: string
  requirements: string[]
  skills?: string[]
  postedAt: Date
  deadline: Date
  isActive: boolean
  benefits?: string[]
}

export interface JobFilter {
  category: string
  type: string
  location: string
  search: string
}

// CV Template types
export interface CVTemplate {
  id: string
  name: string
  category: string
  description: string
  preview: string
  downloadUrl: string
}

// Career Tip types
export interface CareerTip {
  id: string
  title: string
  description: string
  content: string
  category: string
  icon: string
}

// User types
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  avatar?: string
  createdAt: string
}

// Admin Dashboard types
export interface DashboardStats {
  totalJobs: number
  activeJobs: number
  totalApplications: number
  totalUsers: number
}

export interface JobApplication {
  id: string
  jobId: string
  jobTitle: string
  applicantName: string
  applicantEmail: string
  appliedDate: string
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
  resume?: string
  coverLetter?: string
}



// Gallery types
export interface GalleryItem {
  id: string
  title: string
  description: string
  image: string
  category: 'event' | 'achievement' | 'facility' | 'activity'
  date: string
}

// Testimonial types
export interface Testimonial {
  id: string
  name: string
  position: string
  company: string
  message: string
  avatar: string
  rating: number
  graduationYear: number
}

// Partner types
export interface Partner {
  id: string
  name: string
  logo: string
  website?: string
  category: 'industry' | 'education' | 'government'
  description?: string
}

// Contact types
export interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

// Tracer Study types
export interface TracerStudyResponse {
  id: string
  fullName: string
  graduationYear: number
  major: string
  email: string
  employmentStatus: 'employed' | 'unemployed' | 'entrepreneur' | 'continuing-education'
  company?: string
  position?: string
  industry?: string
  salaryRange?: string
  jobRelevance?: 'very-relevant' | 'relevant' | 'somewhat-relevant' | 'not-relevant'
  educationSatisfaction: 'very-satisfied' | 'satisfied' | 'neutral' | 'dissatisfied' | 'very-dissatisfied'
  suggestions?: string
  recommendation: 'definitely' | 'probably' | 'neutral' | 'probably-not' | 'definitely-not'
  submittedAt: string
}

export interface AlumniStory {
  id: string
  name: string
  position: string
  company: string
  graduationYear: number
  major: string
  story: string
  achievement: string
  image: string
  avatar: string
}

// Navigation types
export interface NavItem {
  name: string
  path: string
  icon?: string
  children?: NavItem[]
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Form validation types
export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  message: string
}

export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'file'
  placeholder?: string
  options?: { value: string; label: string }[]
  validation?: ValidationRule[]
  required?: boolean
}

// Notification types
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  actions?: NotificationAction[]
}

export interface NotificationAction {
  label: string
  action: () => void
  style?: 'primary' | 'secondary'
}

// Theme types
export interface ThemeConfig {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
}

// File upload types
export interface FileUpload {
  file: File
  progress: number
  status: 'pending' | 'uploading' | 'success' | 'error'
  url?: string
  error?: string
}

// Search types
export interface SearchResult {
  id: string
  title: string
  description: string
  type: 'job' | 'company' | 'article' | 'page'
  url: string
  relevance: number
}

export interface SearchFilters {
  type?: string[]
  dateRange?: {
    start: string
    end: string
  }
  location?: string[]
  category?: string[]
}