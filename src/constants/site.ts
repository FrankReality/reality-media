export const siteConfig = {
  name: "Reality Media",
  fullName: "Reality Media Digital Prints and Advertisement",
  tagline: "Premium Creative Media Solutions",
  description:
    "Reality Media Digital Prints and Advertisement is a premium modern creative media agency specializing in digital printing, advertising, photography, videography, branding, media production, web design, and digital business solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "info@realitymedia.com",
  phone: "+233 059 164 0900",
  phoneRaw: "+233591640900",
  address: "Mensem, Court Road (near Eagle Eye School), Obuasi, Ghana",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+233591640900",
  social: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/realitymedia",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/realitymedia",
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || "https://twitter.com/realitymedia",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/realitymedia",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "https://tiktok.com/@realitymedia",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/company/realitymedia",
  },
  businessHours: {
    weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
    saturday: "Saturday: 9:00 AM - 4:00 PM",
    sunday: "Sunday: Closed",
  },
} as const;

export const services = {
  printing: [
    { title: "Large Format Printing", slug: "large-format-printing", description: "High-quality large format prints for banners, posters, and signage." },
    { title: "Billboard Printing", slug: "billboard-printing", description: "Eye-catching billboard designs and prints for maximum outdoor visibility." },
    { title: "Sticker Printing", slug: "sticker-printing", description: "Custom sticker printing for branding, labels, and promotional materials." },
    { title: "Flex Banner Printing", slug: "flex-banner-printing", description: "Durable flex banners for events, promotions, and outdoor advertising." },
    { title: "Roll-Up Banners", slug: "roll-up-banners", description: "Portable retractable roll-up banner stands for exhibitions and events." },
    { title: "Business Cards", slug: "business-cards", description: "Premium business card design and printing with various finishes." },
    { title: "Posters & Flyers", slug: "posters-flyers", description: "Vibrant posters and flyers for events, promotions, and marketing." },
    { title: "T-Shirt Printing", slug: "t-shirt-printing", description: "Custom t-shirt printing with various techniques including DTG, screen print, and sublimation." },
    { title: "Mug Branding", slug: "mug-branding", description: "Personalized mug printing for corporate gifts and promotional items." },
    { title: "Souvenir Printing", slug: "souvenir-printing", description: "Custom souvenirs for events, weddings, and corporate functions." },
    { title: "LED Signboards", slug: "led-signboards", description: "Illuminated LED signboards for storefronts and commercial spaces." },
    { title: "3D Signage", slug: "3d-signage", description: "Three-dimensional signage for premium brand visibility." },
    { title: "Corporate Branding", slug: "corporate-branding", description: "Complete corporate identity packages including stationery and brand guidelines." },
    { title: "Vehicle Branding", slug: "vehicle-branding", description: "Professional vehicle wraps and branding for mobile advertising." },
    { title: "Event Branding", slug: "event-branding", description: "Comprehensive event branding from banners to stage backdrops." },
    { title: "Outdoor Advertising", slug: "outdoor-advertising", description: "Strategic outdoor advertising solutions for maximum brand exposure." },
  ],
  photography: [
    { title: "Wedding Photography", slug: "wedding-photography", description: "Capturing your special moments with artistic wedding photography." },
    { title: "Portrait Photography", slug: "portrait-photography", description: "Professional portrait sessions for individuals and families." },
    { title: "Product Photography", slug: "product-photography", description: "Stunning product shots that drive sales and showcase your brand." },
    { title: "Event Photography", slug: "event-photography", description: "Professional event coverage for corporate events and celebrations." },
    { title: "Corporate Photography", slug: "corporate-photography", description: "Professional corporate headshots and team photography." },
    { title: "Studio Photography", slug: "studio-photography", description: "Controlled studio environment for perfect lighting and composition." },
    { title: "Drone Photography", slug: "drone-photography", description: "Aerial photography for real estate, events, and landscape." },
    { title: "Fashion Photography", slug: "fashion-photography", description: "High-fashion photography for brands, models, and lookbooks." },
  ],
  videography: [
    { title: "Wedding Videography", slug: "wedding-videography", description: "Cinematic wedding films that tell your love story." },
    { title: "Commercial Video Production", slug: "commercial-video-production", description: "Professional commercial videos that drive brand awareness." },
    { title: "Corporate Video Shoots", slug: "corporate-video-shoots", description: "Corporate videos for training, marketing, and communication." },
    { title: "Drone Videography", slug: "drone-videography", description: "Aerial video footage for stunning visual storytelling." },
    { title: "Music Video Production", slug: "music-video-production", description: "Creative music video production for artists and labels." },
    { title: "Event Coverage", slug: "event-coverage", description: "Full event video coverage and highlight reel production." },
    { title: "Social Media Video Ads", slug: "social-media-video-ads", description: "Short-form video ads optimized for social media platforms." },
    { title: "Video Editing", slug: "video-editing", description: "Professional video editing and post-production services." },
    { title: "Cinematic Productions", slug: "cinematic-productions", description: "Full cinematic production for documentaries and brand films." },
  ],
  webDesign: [
    { title: "Website Design", slug: "website-design", description: "Custom website design that reflects your brand identity." },
    { title: "E-commerce Development", slug: "ecommerce-development", description: "Full-featured online stores with secure payment integration." },
    { title: "Portfolio Websites", slug: "portfolio-websites", description: "Stunning portfolio websites for creatives and professionals." },
    { title: "Landing Pages", slug: "landing-pages", description: "High-converting landing pages for marketing campaigns." },
    { title: "UI/UX Design", slug: "ui-ux-design", description: "User-centered interface design for web and mobile applications." },
    { title: "SEO Optimization", slug: "seo-optimization", description: "Search engine optimization to increase organic traffic." },
    { title: "Website Maintenance", slug: "website-maintenance", description: "Ongoing website maintenance and support packages." },
    { title: "Speed Optimization", slug: "speed-optimization", description: "Performance optimization for faster load times." },
    { title: "Social Media Advertisement", slug: "social-media-advertisement", description: "Strategic social media advertising campaigns." },
    { title: "Digital Marketing", slug: "digital-marketing", description: "Comprehensive digital marketing strategies for business growth." },
  ],
  graphicDesign: [
    { title: "Flyer Design", slug: "flyer-design", description: "Eye-catching flyers for events, promotions, and marketing campaigns." },
    { title: "Poster Design", slug: "poster-design", description: "Creative poster designs for indoor and outdoor use." },
    { title: "Logo Design", slug: "logo-design", description: "Professional logo design that captures your brand identity." },
    { title: "Banner Design", slug: "banner-design", description: "Digital and print banner designs for all occasions." },
    { title: "Social Media Graphics", slug: "social-media-graphics", description: "Scroll-stopping graphics optimized for all social platforms." },
    { title: "Wedding Invitation Design", slug: "wedding-invitation-design", description: "Elegant wedding invitation cards and stationery." },
    { title: "Label & Packaging Design", slug: "label-packaging-design", description: "Product labels and packaging that stand out on shelves." },
    { title: "Church & Event Flyers", slug: "church-event-flyers", description: "Professional flyers for church programs and events." },
    { title: "Brand Identity Design", slug: "brand-identity-design", description: "Complete brand identity packages including logo, colors, and guidelines." },
  ],
};

export const portfolioCategories = [
  "Photography",
  "Videography",
  "Branding",
  "Printing",
  "Web Design",
  "Graphic Design",
  "Advertising Campaigns",
] as const;

export const shopCategories = [
  "T-Shirts",
  "Mugs",
  "Pens",
  "Stickers",
  "Business Cards",
  "Banners",
  "Roll-Up Stands",
  "Souvenirs",
  "Promotional Materials",
] as const;

export const blogCategories = [
  "Industry News",
  "Tips & Tutorials",
  "Behind the Scenes",
  "Case Studies",
  "Company Updates",
] as const;

export const teamMembers = [
  { name: "Creative Director", role: "Lead Designer & Visionary" },
  { name: "Photography Lead", role: "Senior Photographer" },
  { name: "Videography Director", role: "Cinematographer & Editor" },
  { name: "Web Developer", role: "Full-Stack Developer" },
  { name: "Print Manager", role: "Production Specialist" },
  { name: "Marketing Lead", role: "Digital Marketing Strategist" },
];

export const counterStats = [
  { label: "Projects Completed", value: 1500, suffix: "+" },
  { label: "Happy Clients", value: 800, suffix: "+" },
  { label: "Years Experience", value: 10, suffix: "+" },
  { label: "Team Members", value: 25, suffix: "+" },
];
