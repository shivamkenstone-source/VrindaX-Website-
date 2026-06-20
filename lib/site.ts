import {
  Users,
  Search,
  Briefcase,
  Headphones,
  Building2,
  ClipboardList,
  ShieldCheck,
  Clock,
  Target,
  TrendingUp,
  HeartHandshake,
  Globe,
  Factory,
  Stethoscope,
  ShoppingCart,
  Banknote,
  Truck,
  Hotel,
  Cpu,
  HardHat,
  type LucideIcon,
} from "lucide-react"

export const COMPANY = {
  name: "VrindaX",
  legalName: "VrindaX Corporate Solutions LLP",
  tagline: "Manpower. Staffing. Corporate Solutions.",
  email: "info@vrindaxsolutions.com",
  phone: "+91 98765 43210",
  address: "Level 4, Corporate Tower, Business District, Mumbai, India",
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
]

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  points: string[]
}

export const SERVICES: Service[] = [
  {
    icon: Users,
    title: "Manpower Supply",
    description:
      "Reliable skilled, semi-skilled and unskilled workforce deployed on demand to keep your operations running.",
    points: ["On-demand workforce", "Skilled & unskilled labour", "Pan-India deployment"],
  },
  {
    icon: Search,
    title: "Recruitment",
    description:
      "End-to-end talent acquisition that sources, screens and places the right people for every role you need.",
    points: ["Executive search", "Volume hiring", "Pre-screened candidates"],
  },
  {
    icon: Briefcase,
    title: "Staffing Solutions",
    description:
      "Flexible temporary, contractual and permanent staffing models that scale with your business needs.",
    points: ["Temp & contract staff", "Payroll management", "Compliance handling"],
  },
  {
    icon: Headphones,
    title: "BPO Support",
    description:
      "Dedicated back-office and customer support teams that improve efficiency and customer experience.",
    points: ["Customer support", "Back-office ops", "Data processing"],
  },
  {
    icon: Building2,
    title: "Corporate Solutions",
    description:
      "Comprehensive workforce and process consulting designed to optimise your organisation end to end.",
    points: ["HR consulting", "Process optimisation", "Workforce strategy"],
  },
  {
    icon: ClipboardList,
    title: "Payroll & Compliance",
    description:
      "Accurate payroll processing and statutory compliance management so you stay audit-ready, always.",
    points: ["PF, ESIC & TDS", "Statutory filings", "Audit support"],
  },
]

export type WhyItem = {
  icon: LucideIcon
  title: string
  description: string
}

export const WHY_CHOOSE_US: WhyItem[] = [
  {
    icon: Target,
    title: "Precise Matching",
    description: "A rigorous screening process ensures every candidate fits your role and culture.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Pre-vetted talent pools let us fill positions in days, not weeks.",
  },
  {
    icon: ShieldCheck,
    title: "Full Compliance",
    description: "Statutory, legal and payroll compliance handled with complete transparency.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "A single point of contact who understands your business and goals.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Teams",
    description: "Ramp your workforce up or down without operational overhead.",
  },
  {
    icon: Globe,
    title: "Pan-India Reach",
    description: "Deployment capability across metros, tier-2 cities and industrial hubs.",
  },
]

export type Industry = {
  icon: LucideIcon
  title: string
  description: string
}

export const INDUSTRIES: Industry[] = [
  { icon: Factory, title: "Manufacturing", description: "Plant operators, line workers and supervisors for production floors." },
  { icon: Cpu, title: "IT & Technology", description: "Developers, support engineers and tech talent for fast-moving teams." },
  { icon: Stethoscope, title: "Healthcare", description: "Clinical and non-clinical staff for hospitals and care providers." },
  { icon: ShoppingCart, title: "Retail & FMCG", description: "Store staff, promoters and merchandisers for retail networks." },
  { icon: Banknote, title: "Banking & Finance", description: "Back-office, sales and compliance professionals for BFSI." },
  { icon: Truck, title: "Logistics", description: "Warehouse, dispatch and last-mile delivery workforce at scale." },
  { icon: Hotel, title: "Hospitality", description: "Front-office, housekeeping and F&B teams for hotels and venues." },
  { icon: HardHat, title: "Construction", description: "Skilled trades, site labour and project support personnel." },
]

export const STATS = [
  { value: "15+", label: "Years of experience" },
  { value: "500+", label: "Clients served" },
  { value: "50k+", label: "Placements made" },
  { value: "12", label: "Industries covered" },
]
