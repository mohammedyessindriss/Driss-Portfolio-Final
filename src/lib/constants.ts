export const SITE_CONFIG = {
  name: "Mohammed Yessin Driss",
  shortName: "M. Y. Driss",
  role: "Marketing Operator & Brand Builder",
  location: "Tunis, Tunisia",
  available: true,
  linkedin: "https://www.linkedin.com/in/medyessin-driss/",
  email: "mohammedyessindriss@gmail.com",
  phone: "+216 93 276 999",
  phoneNumber: "93276999",
  whatsapp: "https://wa.me/21693276999",
  tel: "tel:+21693276999",
} as const;

export interface ProjectCreative {
  img: string;
  href: string;
  platform?: 'tiktok' | 'instagram' | 'none';
  type?: string;
  alt?: string;
  aspectRatio?: 'social' | 'square' | '1:1' | '4:5' | 'presentation' | '16:9' | 'A4' | 'print' | '9:16' | 'reel';
}

export interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  role: string;
  tagline: string;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  isLight: boolean;
  hasGradientTheme: boolean;
  metrics: { value: string; label: string }[];
  creatives: ProjectCreative[];
}

export const PROJECTS: Project[] = [
  {
    id: "fibonacia",
    title: "Fibonacia",
    category: "AI-Powered Marketing",
    period: "Dec 2026–Present",
    role: "Freelance Marketing Manager",
    tagline: "Leading marketing operations for an EdTech startup and building a reusable AI-powered content workflow through context engineering, brand knowledge bases and specialized AI skills.",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: false,
    metrics: [
      { value: "4", label: "Specialized AI skills: strategy, competitive intelligence, graphic design and video editing" },
      { value: "AI Content", label: "Workflow for repeatable, context-driven production" },
      { value: "In-House", label: "Video production eliminating reliance on external video editors" },
      { value: "Organic", label: "Momentum restored with strongest recent reach and engagement" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/wZYjHWsc/Fibonacia-Carousel-01-page-0001.jpg', href: 'https://www.instagram.com/p/Dg3EZc_kRdZ/?img_index=1', platform: 'instagram', type: 'Static Post', alt: 'Fibonacia Carousel 1', aspectRatio: '4:5' },
      { img: 'https://i.ibb.co/BKCPpctf/Screenshot-2026-12-16-233712.png', href: 'https://www.instagram.com/p/Dg5r_M2EWIG/?img_index=1', platform: 'instagram', type: 'Static Post', alt: 'Fibonacia Carousel 2', aspectRatio: '4:5' },
      { img: 'https://i.ibb.co/hJxjMGrp/Screenshot-2026-12-16-233904.png', href: 'https://www.instagram.com/reel/Dg-nsuYxpgA/', platform: 'instagram', type: 'Video', alt: 'Fibonacia Video', aspectRatio: '9:16' },
      { img: 'https://i.ibb.co/Hpzt7Zhj/Screenshot-2026-12-19-222627.png', href: 'https://www.instagram.com/reel/DhGizCuRiP5/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==', platform: 'instagram', type: 'Video', alt: 'Fibonacia Video 2', aspectRatio: '9:16' },
      { img: 'https://i.ibb.co/qYwCmrPr/Screenshot-2026-12-19-222652.png', href: 'https://www.instagram.com/reel/DhJDDQloHMY/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==', platform: 'instagram', type: 'Video', alt: 'Fibonacia Video 3', aspectRatio: '9:16' },
    ],
  },
  {
    id: "kamka",
    title: "Kamka Solutions",
    category: "B2B Marketing",
    period: "Mar 2026–Jun 2026",
    role: "Part-Time Marketing Specialist",
    tagline: "Built the LinkedIn communication strategy from scratch for a B2B technology consultancy, combining technical content creation with automated performance tracking.",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: true,
    metrics: [
      { value: "600+", label: "LinkedIn followers" },
      { value: "37K+", label: "LinkedIn impressions" },
      { value: "2 months", label: "To achieve these results" },
      { value: "Automated", label: "Performance tracking system" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/ZpBXyJLH/Screenshot-2026-06-17-013608.png', href: 'https://www.linkedin.com/posts/kamka_the-architecture-activity-7471184583817023489-WbQD', platform: 'instagram', alt: 'Kamka Design 1' },
      { img: 'https://i.ibb.co/b5FvzWnD/Screenshot-2026-06-17-013714.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7470037072959922176', platform: 'instagram', alt: 'Kamka Design 2' },
      { img: 'https://i.ibb.co/Rp3tsBLh/Screenshot-2026-06-17-013800.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7468964911960711169', platform: 'instagram', alt: 'Kamka Design 3' },
      { img: 'https://i.ibb.co/tPX4bHPK/10th-Post-Kamka.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7463166787321278464', platform: 'instagram', alt: 'Kamka Design 4' },
      { img: 'https://i.ibb.co/fVz3qDCC/Screenshot-2026-06-17-014020.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7460705580635164673', platform: 'instagram', alt: 'Kamka Design 5' },
      { img: 'https://i.ibb.co/Vcb7y1MD/Screenshot-2026-06-17-014116.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7454816699846967296', platform: 'instagram', alt: 'Kamka Design 6' },
      { img: 'https://i.ibb.co/VpNwYXhH/Screenshot-2026-06-17-014202.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7447206616883519488', platform: 'instagram', alt: 'Kamka Design 7' },
      { img: 'https://i.ibb.co/9km7crcB/Screenshot-2026-06-18-185154.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7473359019823362048', platform: 'instagram', alt: 'Kamka Design 8' },
      { img: 'https://i.ibb.co/ymFvqfqK/8th-Post-Kamka.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7455888805896781824', platform: 'instagram', alt: 'Kamka Design 9' },
    ],
  },
  {
    id: "tbs-je",
    title: "TBS Junior Enterprise",
    category: "B2B Marketing",
    period: "Jun 2025–Jul 2026",
    role: "Marketing & Communications Director",
    tagline: "Built the marketing strategy for a B2B consulting firm and served as marketing process pilot for its ISO 9001 certification.",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: false,
    metrics: [
      { value: "112K+", label: "organic Facebook views" },
      { value: "114K+", label: "organic Instagram views" },
      { value: "ISO 9001", label: "Certification maintained" },
      { value: "10K+", label: "LinkedIn impressions" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/tT9pjP8F/Screenshot-2026-06-17-001525.png', href: 'https://www.instagram.com/p/DNOOo5jMZAj/', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/WpsQxHNL/1-3.png', href: 'https://www.instagram.com/p/DO9SkNTDfS-/?img_index=1', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/jPp64JBN/Screenshot-2026-06-17-011326.png', href: 'https://www.instagram.com/p/DO6pNYfFXGC/', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/nspfxJqq/Screenshot-2026-06-17-012721.png', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7444732741302169600', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/Nn78zq3N/Screenshot-2026-06-17-011659.png', href: 'https://www.instagram.com/p/DWZiG8RDsxM/?img_index=1', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/QvCSnpk9/Screenshot-2026-06-17-012958.png', href: 'https://www.instagram.com/p/DXNJuZXjSDQ/', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/hFhg5DtT/Screenshot-2026-06-17-012331.png', href: 'https://www.instagram.com/p/DXIKMfiDYiM/', platform: 'instagram', type: 'Video' },
      { img: 'https://i.ibb.co/1GKxNjwN/Screenshot-2026-06-17-012134.png', href: 'https://www.instagram.com/p/DXC40I4DQLu/', platform: 'instagram', type: 'Video' },
      { img: 'https://i.ibb.co/zTC9PTVJ/Screenshot-2026-06-17-011522.png', href: 'https://www.instagram.com/p/DPKDnN5AkHV/', platform: 'instagram', type: 'Video' },
    ],
  },
  {
    id: "bume",
    title: "Bume.tn",
    category: "Brand Launch",
    period: "Jun–Aug 2025",
    role: "Marketing Lead",
    tagline: "Built Bume's marketing, including the brand identity, content, and growth that brought in the first 60 paying students.",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: true,
    metrics: [
      { value: "90K+", label: "Video views" },
      { value: "3,400", label: "Saves" },
      { value: "60", label: "Paying students" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/7tGxRP95/Screenshot-2026-06-16-030538.png', href: 'https://www.tiktok.com/@bume.tn/video/7528161061174791430', platform: 'instagram', type: 'Video' },
      { img: 'https://i.ibb.co/fd2LQjz1/Screenshot-2026-06-16-030711.png', href: 'https://www.tiktok.com/@bume.tn/video/7532238543142341893', platform: 'instagram', type: 'Video' },
      { img: 'https://i.ibb.co/23vjjcxC/Artboard-1.png', href: '#', platform: 'instagram', type: 'Static Post' },
    ],
  },
  {
    id: "croki",
    title: "CROKI",
    category: "Growth & BD",
    period: "Jan–May 2025",
    role: "Digital Marketing & BD Intern",
    tagline: "Created TikTok and Instagram content for Croki, ran customer interviews to shape their pricing, and organized a webinar to bring in new customers.",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: false,
    metrics: [
      { value: "18K+", label: "TikTok organic reach" },
      { value: "30+", label: "Customer interviews conducted" },
      { value: "1", label: "Pricing strategy built" },
      { value: "1", label: "Webinar organized to drive signups" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/gbGnc3y9/Artboard-5.png', href: 'https://www.instagram.com/p/DF_H3RDspxt/?img_index=1', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/9HgJ8128/Screenshot-2026-06-16-031447.png', href: 'https://www.instagram.com/p/DHgzZics4BQ/', platform: 'instagram', type: 'Video' },
      { img: 'https://i.ibb.co/9ktDbS2z/Screenshot-2026-06-16-033933.png', href: 'https://www.tiktok.com/@croki.tn/video/7473239488903384326', platform: 'instagram', type: 'Video' },
    ],
  },
  {
    id: "skills4trade",
    title: "Skills4Trade",
    category: "SaaS Marketing",
    period: "Jun–Aug 2025",
    role: "Digital Marketing Associate",
    tagline: "Owned the full marketing operation of an early-stage SaaS startup independently",
    backgroundColor: "#FFFFFF",
    textColor: "#0F0F0F",
    borderColor: "#E5E7EB",
    isLight: true,
    hasGradientTheme: true,
    metrics: [
      { value: "100%", label: "Solo marketing operation" },
      { value: "3", label: "Channels built from zero" },
      { value: "Direct", label: "CEO coordination" },
    ],
    creatives: [
      { img: 'https://i.ibb.co/xShC2FPx/Screenshot-2026-06-17-013156.png', href: 'https://www.linkedin.com/posts/export360-decision-export_tutorials-activity-7373634258042544128-4Ws_', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/jZ30BvCL/Screenshot-2026-06-17-013313.png', href: 'https://www.linkedin.com/posts/export360-decision-export_ce-que-vous-avez-manqu%C3%A9-cet-%C3%A9t%C3%A9-activity-7370735170909536256-X0ez', platform: 'instagram', type: 'Static Post' },
      { img: 'https://i.ibb.co/LdT038TG/Screenshot-2026-06-17-013508.png', href: 'https://www.linkedin.com/posts/export360-decision-export_learning-by-doing-activity-7383430048495878144-A6YM', platform: 'instagram', type: 'Static Post' },
    ],
  },
];
