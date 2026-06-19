export interface MenuItem {
  id: string;
  name: string;
  category: "cold" | "hot" | "matcha" | "signature";
  description: string;
  ingredients: string[];
  strength: number; // 1 to 5 index
  recommendedTime: string;
  funFact: string;
  image: string;
  price: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  tag?: string; // e.g. "Verified Traveler", "Local Guide"
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "coffee" | "people" | "events" | "interior" | "travel";
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  category: string;
  image: string;
  date: string;
  author: string;
}
