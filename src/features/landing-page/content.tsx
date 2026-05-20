import type { 
  TrustedPartner, 
  Features,
  ChannelProps,
  HowItWorksStep,
  TestimonialProps
} from "./types";
import { Bell, Globe, Layers, MapPin, Shield, Target, Zap, Tv, Radio } from "lucide-react";

// Build Logo.dev CDN URLs and include publishable token if provided via Vite env
const LOGO_DEV_TOKEN = import.meta.env.VITE_LOGO_DEV_TOKEN as string | undefined;
function logoDevUrl(domain: string, size = 128) {
  const base = `https://img.logo.dev/${domain}?size=${size}&format=png`;
  return LOGO_DEV_TOKEN ? `${base}&token=${LOGO_DEV_TOKEN}` : base;
}

export const trustedPartners: TrustedPartner[] = [
    {
        name: "MTN",
    logo: logoDevUrl("mtn.com"),
    },
    {
        name: "Accra Brewery",
    logo: logoDevUrl("accrabrewery.com.gh"),
    },
    {
      name: "MultiTV Ghana",
      logo: logoDevUrl("multimediaghana.com"),
    },
        {
        name: "Modern Ghana Radio",
    logo: logoDevUrl("radio.modernghana.com"),
    },
        {
        name: "Ogilvy Ghana",
    logo: logoDevUrl("ogilvy.com"),
    },
        {
        name: "PHD Media",
    logo: logoDevUrl("phdghana.com"),
    },
    {
        name: "Unilever Ghana",
    logo: logoDevUrl("unileverghana.com"),
    },
    {
        name: "Ghana Post",
    logo: logoDevUrl("ghanapost.com.gh"),
    }
]

export const  features: Features[] = [
  {
    icon: Bell,
    title: "Real-Time Analytics",
    desc: "Track campaign reach, impressions, ROI, and compliance across all media channels — updated live.",
  },
  {
    icon: Layers,
    title: "Unified Media Planning",
    desc: "Plan, buy and manage TV, Radio, Outdoor, and Digital campaigns from a single intuitive dashboard.",
  },
  {
    icon: Zap,
    title: "AI-Powered Recommendations",
    desc: "Our AI engine analyzes your budget, goals, and audience to recommend the best media mix for Ghana.",
  },
  {
    icon: Bell,
    title: "Automated Work Orders",
    desc: "Automatically notify vendors with work orders and stop orders whenever your campaign status changes.",
  },
  {
    icon: Shield,
    title: "Vendor Compliance Tracking",
    desc: "Vendors confirm airings directly on the platform, giving you a verified proof-of-performance record.",
  },
  {
    icon: Target,
    title: "Campaign Grouping & Reports",
    desc: "Group campaigns by name, drill into station-level breakdowns, and export detailed PDF/CSV reports.",
  },
];

export const channels: ChannelProps[] = [
  { 
    icon: Tv, 
    label: "Television", 
    count: "20+ Stations", 
    color: "from-blue-500 to-blue-700" 
  },
  { 
    icon: Radio, 
    label: "Radio", count: "50+ Stations", 
    color: "from-amber-500 to-amber-700" 
  },
  { 
    icon: MapPin, 
    label: "Outdoor / OOH", 
    count: "100+ Billboards", 
    color: "from-green-500 to-green-700" 
  },
  { 
    icon: Globe, 
    label: "Digital", 
    count: "Social, SEO & Programmatic", 
    color: "from-purple-500 to-purple-700" 
  },
];

export const steps: HowItWorksStep[] = [
  { 
    num: "01", 
    title: "Set Your Goals", 
    desc: "Define your campaign objectives, target demographics, and budget — all in one form." 
  },
  { 
    num: "02", 
    title: "Plan Your Media Mix", 
    desc: "Manullay plan or use our AI planner to allocate your budget across the highest-performing channels in Ghana." 
  },
  { 
    num: "03", 
    title: "Buy & Activate", 
    desc: "Confirm your media purchase and make payments with a single click. Vendors receive work orders automatically." 
  },
  { 
    num: "04", 
    title: "Track & Optimise", 
    desc: "Monitor live performance data and get actionable insights to maximise your ROI." 
  },
];

export const testimonials: TestimonialProps[] = [
  {
    name: "Abena Mensah",
    role: "Marketing Director, Accra Foods Ltd",
    quote: "The Media Marketplace transformed how we manage our advertising. We now run TV, radio and digital campaigns from one place and our ROI has improved by 40%.",
    stars: 5,
  },
  {
    name: "Kwame Asante",
    role: "CEO, Asante Media Agency",
    quote: "The automated work orders alone saved our team hours every week. Vendor compliance tracking means we never have to chase proof of performance again.",
    stars: 5,
  },
  {
    name: "Efua Darko",
    role: "Brand Manager, Ghana Breweries",
    quote: "The AI planner suggested a media mix we hadn't considered. Within 6 weeks we saw our reach grow by 60% without increasing our budget.",
    stars: 5,
  },
];
