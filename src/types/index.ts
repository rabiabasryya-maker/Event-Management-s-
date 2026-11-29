export type UserRole = 'super_admin' | 'event_manager' | 'editor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  lastLogin?: string;
}

export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  badgeColor?: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  description: string;
  fullStory: string;
  clientName: string;
  eventDate: string;
  guestCount: number;
  venue: string;
  budgetTier: '$' | '$$' | '$$$' | '$$$$';
  featured: boolean;
  coverImage: string;
  galleryImages: string[];
  status: 'published' | 'draft' | 'archived';
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  iconName: string;
  coverImage: string;
  priceRange: string;
  inclusions: string[];
  timelineWeeks: string;
  popular: boolean;
  isActive: boolean;
}

export interface HomepageSlider {
  id: string;
  title: string;
  subtitle: string;
  kicker: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  imageUrl: string;
  order: number;
  isActive: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate?: string;
  guestCount?: number;
  budget?: string;
  subject: string;
  message: string;
  isRead: boolean;
  isStarred: boolean;
  replyStatus: 'pending' | 'in_progress' | 'replied' | 'closed';
  createdAt: string;
  replyNotes?: string;
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  phone: string;
  secondaryPhone: string;
  email: string;
  supportEmail: string;
  address: string;
  cityStateZip: string;
  googleMapsEmbedUrl: string;
  mission: string;
  vision: string;
  history: string;
  stats: {
    eventsProduced: number;
    happyClientsPercent: number;
    yearsExperience: number;
    industryAwards: number;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    pinterest: string;
    linkedin: string;
  };
  businessHours: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  eventType: string;
  date: string;
  quote: string;
  rating: number;
  avatarUrl: string;
  location: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  email: string;
  linkedin: string;
  yearsExp: number;
}

export interface AuditLog {
  id: string;
  userEmail: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'REPLY';
  entity: string;
  details: string;
  createdAt: string;
}

export interface EventQuoteEstimate {
  eventType: string;
  guestCount: number;
  stylingTier: 'classic' | 'luxury' | 'royal';
  cateringOption: boolean;
  stageLightingAV: boolean;
  fullFloralDesign: boolean;
  estimatedMin: number;
  estimatedMax: number;
}
