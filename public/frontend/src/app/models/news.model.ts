export interface News {
  _id?: string;
  newsId: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  paragraphs?: string[];
  coverImage?: string;
  author: string;
  category: 'Berita' | 'Pengumuman' | 'Event' | 'Artikel' | 'Tips';
  tags: string[];
  status: 'Draft' | 'Published' | 'Archived';
  publishDate: Date | string;
  views?: number;
  featured?: boolean;
  metaDescription?: string;
  metaKeywords?: string[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
