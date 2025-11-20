export interface GalleryImage {
  src: string;
  alt: string;
  description?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  date: string; // e.g., "September 2023"
  location: string; // e.g., "Kyoto, Japan"
  coordinates: { lat: number; lng: number; };
  coverImage: {
    src: string;
    alt: string;
  };
  tags: string[];
  techStack: string[];
  story: string; // Markdown or rich text content for the main story
  highlights: string[]; // Key takeaways or achievements
  gallery: GalleryImage[];
  links: {
    label: string;
    url: string;
  }[];
}
