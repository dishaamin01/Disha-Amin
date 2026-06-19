import { MenuItem, TeamMember, Review, GalleryItem, BlogPost } from "./types";

export const HERO_SLIDES = [
  {
    id: "slide-1",
    title: "Sip Ocean Breezes",
    description: "Every cup is a getaway. Experience our signature cold brews infused with the refreshing touch of Rio's coastline.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1600&q=80",
    badge: "Beach Vibe"
  },
  {
    id: "slide-2",
    title: "Our Matcha Sanctuary",
    description: "Grown under shade, poured with sunshine. Our stone-ground ceremonial matcha is whisked fresh daily.",
    image: "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&w=1600&q=80",
    badge: "Matcha Moment"
  },
  {
    id: "slide-3",
    title: "Workspace By The Sea",
    description: "Equipped with high-speed fiber, cozy nooks, and bottomless espresso. The ultimate haven for digital nomads.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
    badge: "Nomad Friendly"
  },
  {
    id: "slide-4",
    title: "From Bean to Beach",
    description: "Ethically sourced single origins from Brazil, roasted profile-specific, served on direct sand lines.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    badge: "Coffee Culture"
  }
];

export const WORLD_TICKER = [
  { term: "Coffee", lang: "English" },
  { term: "Café", lang: "Portuguese/French" },
  { term: "Kaffee", lang: "German" },
  { term: "Kopi", lang: "Indonesian/Malay" },
  { term: "Kahve", lang: "Turkish" },
  { term: "Caffè", lang: "Italian" },
  { term: "コーヒー", lang: "Japanese" },
  { term: "咖啡", lang: "Chinese" },
  { term: "قهوة", lang: "Arabic" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "vietnamese-coffee",
    name: "Vietnamese Iced Coffee",
    category: "cold",
    description: "Strong, slow-dripped Robusta poured over thick condensed milk and crushed coastal ice.",
    ingredients: ["Robusta Beans", "Sweetened Condensed Milk", "Crushed Ice", "Sea Salt Hint"],
    strength: 5,
    recommendedTime: "Early Morning Kickstart",
    funFact: "Known as Cà phê đá. The slow drip filtration process represents letting go of rush hours.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    price: "R$ 18.00"
  },
  {
    id: "ceremonial-matcha",
    name: "Matcha Coconut Breeze",
    category: "matcha",
    description: "Uji ceremonial-grade matcha layer suspended gently over pure pressed organic coconut water and simple syrup.",
    ingredients: ["Organic Ceremonial Matcha", "Pressed Coconut Water", "Slight Agave Sweetener", "Mint Garnish"],
    strength: 2,
    recommendedTime: "Mid-day Hydration & Calm Focus",
    funFact: "Matcha contains L-theanine, which releases caffeine slowly, preventing any post-coffee crashes.",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
    price: "R$ 20.00"
  },
  {
    id: "copacabana-coldbrew",
    name: "Copacabana Nitro Brew",
    category: "cold",
    description: "20-hour cold-steeped bourbon beans infused with nitrogen gas for a velvety cascade of creamy foam.",
    ingredients: ["Cold Steeped Brazilian Beans", "Nitrogen Gas infusion", "Dehydrated Orange wheel"],
    strength: 4,
    recommendedTime: "Pre-surf Energy Boost",
    funFact: "Our cold brew is charged with actual nitrogen, mimicking the refreshing creaminess of a draft beer without the alcohol.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    price: "R$ 19.50"
  },
  {
    id: "ipanema-cappuccino",
    name: "Ipanema Sea-Salt Cappuccino",
    category: "signature",
    description: "Classic double espresso topped with rich microfoam, toasted vanilla dust, and a pinch of Atlantic sea salt.",
    ingredients: ["Rich Espresso", "Toasted Oat Milk or Whole Milk", "Atlantic Sea Salt Rim", "Vanilla Powder"],
    strength: 3,
    recommendedTime: "Sunset Reflection",
    funFact: "Salt cuts through coffee's bitterness, unleashing the raw dark cacao undertones naturally.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    price: "R$ 16.50"
  },
  {
    id: "rio-espresso",
    name: "De Janeiro Black Espresso",
    category: "hot",
    description: "Single-origin Brazilian Yellow Bourbon bean extraction. Sweet notes of sugar cane and toasted almond.",
    ingredients: ["Brazilian Yellow Bourbon Beans", "Artisan Filtered Soft Water"],
    strength: 5,
    recommendedTime: "Morning Meditation",
    funFact: "Extracted exactly at 92.5°C under 9 bars of pressure to preserve delicate tropical floral esters.",
    image: "https://images.unsplash.com/photo-1510972527409-cef190317417?auto=format&fit=crop&w=800&q=80",
    price: "R$ 10.00"
  },
  {
    id: "sand-beige-latte",
    name: "Sand Beige Caramel Latte",
    category: "signature",
    description: "Creamy steamed milk, dual-espresso shot, and a signature house-melted dark brown caramel swirl.",
    ingredients: ["Double Shot Espresso", "Steamed Cream Milk", "Artisanal Caramel Melt"],
    strength: 3,
    recommendedTime: "Weekend Brunch Leisure",
    funFact: "The sand caramel matches the coordinates of the legendary Copacabana shoreline sand pattern.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80",
    price: "R$ 17.50"
  },
  {
    id: "americana-frio",
    name: "Americano do Sol",
    category: "hot",
    description: "A double espresso elongated with hot mountain spring water and sweetened with a single drop of local honey.",
    ingredients: ["Double Espresso", "Vargem Alta Purified Spring Water", "Raw Wildflower Honey"],
    strength: 4,
    recommendedTime: "Early Afternoon Creative Work",
    funFact: "The word Americano was coined when US soldiers diluted espresso to resemble their filter coffee during WWII.",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    price: "R$ 12.00"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rohan",
    name: "Rohan",
    role: "Head Barista & Roasting Director",
    quote: "Turning coffee beans into smiles since 2025.",
    bio: "Rohan spent years studying micro-climates in Cerrado Mineiro. He brews with precision, listening closely to the crackle of roasting drums like a symphony.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "clara",
    name: "Clara",
    role: "Sensory Lead & Latte Artist",
    quote: "A cup of coffee is a postcard for the soul.",
    bio: "Clara brings her beachside watercolor passion onto the coffee foam. Her ocean-wave latte art has won regional acclaim and brightened thousands of mornings.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "thiago",
    name: "Thiago",
    role: "Café Curator & Nomad Connector",
    quote: "Creating space for work, play, and everything in between.",
    bio: "As a former travel journalist, Thiago designed our space to foster collaboration. He's always ready to share local surf secrets over a cold brew.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Gabriela Mendes",
    rating: 5,
    text: "The coconut matcha is an absolute dream! It felt like I was working directly from a Rio hammock. High-speed WiFi is amazing too.",
    date: "June 12, 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    tag: "Verified Nomad"
  },
  {
    id: "rev-2",
    name: "Arthur Santos",
    rating: 5,
    text: "Easily the best coffee spot in town. Rohan's Robusta drip takes me back to my wanderlust trips in SE Asia. Unforgettable!",
    date: "June 15, 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    tag: "Traveler & Guide"
  },
  {
    id: "rev-3",
    name: "Jessica Taylor",
    rating: 5,
    text: "Love the custom sea-salt foam on the Cappuccino! It perfectly ties together the sand-beach mood of the interior design.",
    date: "June 17, 2026",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    tag: "Local Regular"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "vietnamese-coffee-history",
    title: "The Unforgettable Drip: History of Vietnamese Coffee",
    excerpt: "Explore how condensed milk and condensed patience brewed a legacy of resilience, strength, and global fascination.",
    content: `Vietnamese coffee culture is defined by patience. Introduced by French colonists in the 19th century, coffee took a unique path in Vietnam. Due to a scarcity of fresh milk, locals paired their robust brews with thick, sweet condensed milk over ice.

The result? The famous Cà Phê Sữa Đá. Our coffee house pays homage to this slow-drip phin filter tradition. Each drip represents slowing down and enjoying the present moment—a beautiful travel memory translated directly into your glass here at Coffee De Janeiro.`,
    readTime: "4 min read",
    category: "Coffee History",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    date: "May 14, 2026",
    author: "Rohan"
  },
  {
    id: "matcha-trending",
    title: "Green Sunshine: Why Ceremonial Matcha is Trending",
    excerpt: "Far beyond a simple aesthetic, matcha represents an ancient ritual of mindful wellness perfect for modern creative workers.",
    content: `Walk into any trend-forward space today and you'll find vibrant bowls of green matcha latte. But what makes ceremonial-grade Uji matcha so unique? Key lies in L-theanine, an amino acid that works synergistically with caffeine.

Unlike the sharp spike and crash of common coffee products, matcha delivers 'calm alertness' over a robust 6-hour window. Combined with refreshing coconut water, our Match Coconut Breeze keeps your cognitive state beautifully inspired.`,
    readTime: "3 min read",
    category: "Wellness & Rituals",
    image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80",
    date: "June 02, 2026",
    author: "Clara"
  },
  {
    id: "coffee-productivity",
    title: "Bean & Wi-Fi: Coffee & Productivity for Digital Nomads",
    excerpt: "How the ambient murmur of café steam, clinking ceramic cups, and structured caffeine cycles create the ultimate flow state.",
    content: `Psychologists call it the 'medium ambient noise effect'. A gentle 70-decibel hum—consisting of espresso bars steaming milk, gentle acoustic melodies, and casual remote worker hum—is proven to boost creative issue-solving compared to a completely silent library.

We built Coffee De Janeiro with custom plug points, ultra-fast dual-WAN connections, and ergonomically shaped wooden seats. Paired with high-energy Nitro Cold Brews, your morning task list will breeze past like a warm wind on Ipanema beach.`,
    readTime: "5 min read",
    category: "Remote Work Vibe",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    date: "June 10, 2026",
    author: "Thiago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    alt: "Cold brew coffee cup next to green sea vines on coastal wood",
    category: "coffee"
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    alt: "Pouring coffee with robusta beans on table",
    category: "coffee"
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80",
    alt: "Hand crafting custom matcha tea powder with whisk",
    category: "coffee"
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    alt: "Remote worker sipping latte typing",
    category: "people"
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    alt: "Staff smiling with customized Coffee De Janeiro beach cup",
    category: "people"
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    alt: "Warm sand beach sunset travel inspiration",
    category: "travel"
  },
  {
    id: "gal-7",
    src: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
    alt: "Ocean shells and sunglasses with iced latte on beach towel",
    category: "travel"
  },
  {
    id: "gal-8",
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    alt: "Barista station inside the cozy beachside cafe interior",
    category: "interior"
  },
  {
    id: "gal-9",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Gathering of local nomads at our weekend cupping workshop",
    category: "events"
  }
];
