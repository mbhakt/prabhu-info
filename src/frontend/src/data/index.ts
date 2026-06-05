import type {
  CompanyStat,
  EnquiryForm,
  Industry,
  NavLink,
  ProcessStep,
  Project,
  Service,
  Technology,
  Testimonial,
  WhyChooseItem,
} from "@/types";

export const companyStats: CompanyStat[] = [
  { label: "Years Experience", value: "8", suffix: "+" },
  { label: "Projects Completed", value: "250", suffix: "+" },
  { label: "Happy Clients", value: "180", suffix: "+" },
  { label: "Technologies", value: "25", suffix: "+" },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Technologies", href: "#technologies" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    id: 1,
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed to streamline your business operations and drive growth.",
    icon: "Code2",
  },
  {
    id: 2,
    title: "Website Development",
    description:
      "Responsive, high-performance websites built with modern technologies for maximum impact.",
    icon: "Globe",
  },
  {
    id: 3,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    icon: "Smartphone",
  },
  {
    id: 4,
    title: "ERP Solutions",
    description:
      "Comprehensive enterprise resource planning systems to unify and optimize your business processes.",
    icon: "Building2",
  },
  {
    id: 5,
    title: "Billing Software",
    description:
      "Automated invoicing and billing systems that simplify financial management and compliance.",
    icon: "Receipt",
  },
  {
    id: 6,
    title: "CRM Systems",
    description:
      "Customer relationship management platforms to nurture leads and strengthen client relationships.",
    icon: "Users",
  },
  {
    id: 7,
    title: "E-Commerce Solutions",
    description:
      "Scalable online stores with secure payment gateways and seamless shopping experiences.",
    icon: "ShoppingCart",
  },
  {
    id: 8,
    title: "Cloud Applications",
    description:
      "Cloud-native applications built for reliability, scalability, and cost-efficiency.",
    icon: "Cloud",
  },
  {
    id: 9,
    title: "UI/UX Design",
    description:
      "User-centered design that combines aesthetics with functionality for delightful digital experiences.",
    icon: "Palette",
  },
  {
    id: 10,
    title: "Digital Branding",
    description:
      "Strategic brand identity and digital presence that sets you apart from the competition.",
    icon: "Sparkles",
  },
  {
    id: 11,
    title: "Maintenance & Support",
    description:
      "Ongoing technical support and maintenance to keep your systems running at peak performance.",
    icon: "Wrench",
  },
];

export const industries: Industry[] = [
  {
    id: 1,
    title: "Retail",
    description:
      "POS systems, inventory management, and customer loyalty platforms.",
    icon: "Store",
  },
  {
    id: 2,
    title: "Wholesale",
    description: "B2B portals, order management, and supply chain solutions.",
    icon: "Truck",
  },
  {
    id: 3,
    title: "Distribution",
    description:
      "Logistics tracking, warehouse management, and route optimization.",
    icon: "MapPin",
  },
  {
    id: 4,
    title: "Finance",
    description:
      "Accounting software, payment gateways, and financial analytics.",
    icon: "Landmark",
  },
  {
    id: 5,
    title: "Healthcare",
    description:
      "Patient management, telemedicine, and medical billing systems.",
    icon: "HeartPulse",
  },
  {
    id: 6,
    title: "Education",
    description: "LMS platforms, student portals, and examination management.",
    icon: "GraduationCap",
  },
  {
    id: 7,
    title: "Manufacturing",
    description: "Production planning, quality control, and IoT integration.",
    icon: "Factory",
  },
  {
    id: 8,
    title: "Logistics",
    description:
      "Fleet management, shipment tracking, and delivery optimization.",
    icon: "Package",
  },
  {
    id: 9,
    title: "Temple Management",
    description: "Donation tracking, event scheduling, and devotee management.",
    icon: "Church",
  },
  {
    id: 10,
    title: "Printing & Media",
    description:
      "Print workflow automation, design tools, and media asset management.",
    icon: "Printer",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "MediCare Hospital Portal",
    category: "Web Apps",
    description:
      "A comprehensive hospital management system with patient records, appointment scheduling, and billing integration.",
    image: "/assets/images/project-1.jpg",
    technologies: ["React", "Node.js", "MySQL"],
    liveUrl: "#",
  },
  {
    id: 2,
    title: "ShopEase Mobile App",
    category: "Mobile Apps",
    description:
      "A feature-rich e-commerce mobile application with real-time inventory, secure payments, and AI recommendations.",
    image: "/assets/images/project-2.jpg",
    technologies: ["Flutter", "Firebase", "Stripe"],
    liveUrl: "#",
  },
  {
    id: 3,
    title: "Enterprise ERP Suite",
    category: "ERP Systems",
    description:
      "End-to-end ERP solution for a manufacturing company with modules for HR, finance, inventory, and production.",
    image: "/assets/images/project-3.jpg",
    technologies: ["Angular", ".NET", "SQL Server"],
    liveUrl: "#",
  },
  {
    id: 4,
    title: "QuickBill Invoicing",
    category: "Billing Software",
    description:
      "GST-compliant billing and invoicing software with automated tax calculations and multi-currency support.",
    image: "/assets/images/project-4.jpg",
    technologies: ["Vue.js", "PHP", "MySQL"],
    liveUrl: "#",
  },
  {
    id: 5,
    title: "LeadPro CRM",
    category: "CRM",
    description:
      "Sales-focused CRM with pipeline management, automated follow-ups, and detailed analytics dashboards.",
    image: "/assets/images/project-5.jpg",
    technologies: ["React", "Node.js", "MongoDB"],
    liveUrl: "#",
  },
  {
    id: 6,
    title: "BrandCraft Identity",
    category: "Branding",
    description:
      "Complete digital branding package including logo design, brand guidelines, and marketing collateral.",
    image: "/assets/images/project-6.jpg",
    technologies: ["Figma", "Adobe CC"],
    liveUrl: "#",
  },
  {
    id: 7,
    title: "EduLearn LMS",
    category: "Web Apps",
    description:
      "Learning management system with video courses, quizzes, progress tracking, and certification.",
    image: "/assets/images/project-7.jpg",
    technologies: ["Next.js", "Prisma", "PostgreSQL"],
    liveUrl: "#",
  },
  {
    id: 8,
    title: "FleetTrack Logistics",
    category: "Web Apps",
    description:
      "Real-time fleet tracking and logistics management platform with GPS integration and route optimization.",
    image: "/assets/images/project-8.jpg",
    technologies: ["React", "Node.js", "MongoDB"],
    liveUrl: "#",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Shetty",
    company: "Shetty Enterprises",
    role: "Managing Director",
    avatar: "/assets/images/avatar-1.jpg",
    rating: 5,
    quote:
      "Prabhu Info transformed our entire billing process. Their custom software reduced our invoice processing time by 70%. Exceptional team and outstanding support.",
  },
  {
    id: 2,
    name: "Priya Kamath",
    company: "Coastal Healthcare",
    role: "Operations Head",
    avatar: "/assets/images/avatar-2.jpg",
    rating: 5,
    quote:
      "The hospital management system they built is intuitive and reliable. Our staff adapted quickly, and patient satisfaction scores have improved significantly.",
  },
  {
    id: 3,
    name: "Mohammed Irfan",
    company: "Irfan Traders",
    role: "CEO",
    avatar: "/assets/images/avatar-3.jpg",
    rating: 5,
    quote:
      "From concept to deployment, Prabhu Info delivered our e-commerce platform on time and within budget. Sales have increased by 40% since launch.",
  },
  {
    id: 4,
    name: "Ananya Pai",
    company: "Pai Education Trust",
    role: "Director",
    avatar: "/assets/images/avatar-4.jpg",
    rating: 5,
    quote:
      "The LMS platform they developed for our institution handles 5,000+ students seamlessly. Their attention to detail and post-launch support is remarkable.",
  },
  {
    id: 5,
    name: "Vikram Nayak",
    company: "Nayak Logistics",
    role: "Founder",
    avatar: "/assets/images/avatar-5.jpg",
    rating: 5,
    quote:
      "Our fleet management system from Prabhu Info has revolutionized how we track deliveries. Real-time GPS and automated reports save us hours every day.",
  },
];

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: 1,
    title: "Affordable Solutions",
    description:
      "Enterprise-grade quality at competitive pricing tailored for Indian businesses.",
    icon: "Wallet",
    stat: "40%",
    statLabel: "Cost Savings",
  },
  {
    id: 2,
    title: "Fast Delivery",
    description:
      "Agile development methodology ensures rapid prototyping and on-time delivery.",
    icon: "Zap",
    stat: "2x",
    statLabel: "Faster Delivery",
  },
  {
    id: 3,
    title: "Experienced Team",
    description:
      "Skilled developers with 8+ years of experience across diverse industries.",
    icon: "Award",
    stat: "15+",
    statLabel: "Expert Developers",
  },
  {
    id: 4,
    title: "Business-Oriented",
    description:
      "Solutions designed around your business goals, not just technical specifications.",
    icon: "Target",
    stat: "95%",
    statLabel: "Client Satisfaction",
  },
  {
    id: 5,
    title: "Dedicated Support",
    description:
      "24/7 technical support with dedicated account managers for every project.",
    icon: "Headphones",
    stat: "<2h",
    statLabel: "Response Time",
  },
  {
    id: 6,
    title: "Secure Systems",
    description:
      "Enterprise-grade security with encryption, audits, and compliance standards.",
    icon: "Shield",
    stat: "100%",
    statLabel: "Data Security",
  },
  {
    id: 7,
    title: "Scalable Architecture",
    description:
      "Cloud-native solutions that grow seamlessly with your business needs.",
    icon: "TrendingUp",
    stat: "10x",
    statLabel: "Scalability",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Requirement Analysis",
    description:
      "Deep dive into your business needs, goals, and technical requirements.",
    icon: "Search",
  },
  {
    id: 2,
    title: "Planning",
    description:
      "Strategic roadmap with timelines, milestones, and resource allocation.",
    icon: "ClipboardList",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description:
      "Wireframes, prototypes, and pixel-perfect designs aligned with your brand.",
    icon: "PenTool",
  },
  {
    id: 4,
    title: "Development",
    description:
      "Agile sprints with regular demos, code reviews, and quality checks.",
    icon: "Code",
  },
  {
    id: 5,
    title: "Testing",
    description:
      "Comprehensive QA including functional, performance, and security testing.",
    icon: "CheckCircle",
  },
  {
    id: 6,
    title: "Deployment",
    description:
      "Smooth launch with CI/CD pipelines, monitoring, and rollback strategies.",
    icon: "Rocket",
  },
  {
    id: 7,
    title: "Support",
    description: "Ongoing maintenance, updates, and 24/7 technical assistance.",
    icon: "LifeBuoy",
  },
];

export const technologies: Technology[] = [
  { id: 1, name: "React", category: "Frontend", icon: "Atom" },
  { id: 2, name: "Angular", category: "Frontend", icon: "Aperture" },
  { id: 3, name: "Vue", category: "Frontend", icon: "Triangle" },
  { id: 4, name: "Node.js", category: "Backend", icon: "Server" },
  { id: 5, name: "PHP", category: "Backend", icon: "FileCode" },
  { id: 6, name: ".NET", category: "Backend", icon: "Box" },
  { id: 7, name: "MySQL", category: "Database", icon: "Database" },
  { id: 8, name: "MongoDB", category: "Database", icon: "Leaf" },
  { id: 9, name: "Flutter", category: "Mobile", icon: "Smartphone" },
  { id: 10, name: "Android", category: "Mobile", icon: "Bot" },
];

export const portfolioCategories = [
  "All",
  "Web Apps",
  "Mobile Apps",
  "ERP Systems",
  "Billing Software",
  "CRM",
  "Branding",
];

export const enquiryServices = [
  "Custom Software Development",
  "Website Development",
  "Mobile App Development",
  "ERP Solutions",
  "Billing Software",
  "CRM Systems",
  "E-Commerce Solutions",
  "Cloud Applications",
  "UI/UX Design",
  "Digital Branding",
  "Maintenance & Support",
];

export const defaultEnquiry: EnquiryForm = {
  name: "",
  phone: "",
  email: "",
  company: "",
  serviceRequired: "",
  message: "",
};
