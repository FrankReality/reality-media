export interface ServiceType {
  id: string;
  title: string;
  slug: string;
  description: string;
  content?: string;
  category: string;
  icon?: string;
  image?: string;
  features: string[];
  price?: string;
  priceNote?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PortfolioItemType {
  id: string;
  title: string;
  slug: string;
  description?: string;
  category: string;
  client?: string;
  location?: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  serviceId?: string;
}

export interface BlogPostType {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  tags: string[];
  author: string;
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductType {
  id: string;
  name: string;
  slug: string;
  description: string;
  content?: string;
  category: string;
  price: number;
  salePrice?: number;
  images: string[];
  inStock: boolean;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookingType {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time?: string;
  details?: string;
  files: string[];
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QuotationType {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  services: string[];
  budget?: string;
  details: string;
  files: string[];
  status: "pending" | "reviewing" | "quoted" | "accepted" | "rejected";
  quotedAmount?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TestimonialType {
  id: string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  avatar?: string;
  rating: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactMessageType {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}
