import {
  BadgeCheck,
  Boxes,
  ClipboardCheck,
  Factory,
  FileText,
  Gauge,
  Handshake,
  Layers3,
  PackageSearch,
  SearchCheck,
  ShieldCheck,
  Ship,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type IconItem = {
  icon: LucideIcon;
};

export const company = {
  name: 'Mirai Life Sciences Private Limited',
  shortName: 'Mirai Life Sciences',
  md: 'K. Srinivasa Reddy',
  phoneDisplay: '+91 93969 25153',
  phoneHref: '+919396925153',
  whatsappNumber: '919396925153',
  email: 'srinivas.k@mirailifesciences.com',
  altEmail: 'mirailifesciences@gmail.com',
  website: 'www.mirailifesciences.com',
  websiteHref: 'https://www.mirailifesciences.com',
  addressLines: [
    '8-SN/C 39, Simhapuri Colony,',
    'Bowrampet, Medchal - Malkajgiri,',
    'Hyderabad, Telangana – 500043,',
    'India.',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      '8-SN/C 39, Simhapuri Colony, Bowrampet, Medchal - Malkajgiri, Hyderabad, Telangana 500043, India',
    ),
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const enquiryLink = (productOption: string) =>
  `/contact?product=${encodeURIComponent(productOption)}#enquiry`;

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Quality', to: '/quality' },
  { label: 'Contact', to: '/contact' },
];

export const productOptions = [
  'In-House Manufactured API Intermediates',
  'APIs',
  'Finished Formulations',
  'Excipients',
  'Pharmaceutical Pellets',
  'API Impurities',
  'Reference Standards',
  'Pharmaceutical Product Sourcing',
  'Manufacturing Enquiry',
  'Export / Supply Enquiry',
  'General Enquiry',
];

export const capabilities: Array<
  IconItem & { num: string; title: string; desc: string }
> = [
  {
    num: '01',
    title: 'API Intermediate Manufacturing',
    desc: 'In-house manufacturing of API intermediates.',
    icon: Factory,
  },
  {
    num: '02',
    title: 'GMP Facility Infrastructure',
    desc: 'Dedicated manufacturing infrastructure and quality-oriented operations.',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Pharmaceutical Product Portfolio',
    desc: 'Access to multiple pharmaceutical product categories.',
    icon: Layers3,
  },
  {
    num: '04',
    title: 'Industry-Focused Solutions',
    desc: 'Addressing product and procurement requirements.',
    icon: Workflow,
  },
];

export type Service = IconItem & {
  num: string;
  title: string;
  desc: string;
  productOption: string;
};

export const services: Service[] = [
  {
    num: '01',
    title: 'API Intermediate Manufacturing',
    desc: 'In-house manufacturing of API intermediates through Mirai’s own manufacturing facility.',
    icon: Factory,
    productOption: 'In-House Manufactured API Intermediates',
  },
  {
    num: '02',
    title: 'Pharmaceutical Product Sourcing',
    desc: 'Facilitating access to a broader portfolio of pharmaceutical products to address industry requirements.',
    icon: PackageSearch,
    productOption: 'Pharmaceutical Product Sourcing',
  },
  {
    num: '03',
    title: 'Product Identification and Procurement Support',
    desc: 'Understanding product requirements and coordinating suitable product options.',
    icon: SearchCheck,
    productOption: 'Pharmaceutical Product Sourcing',
  },
  {
    num: '04',
    title: 'Technical Documentation Coordination',
    desc: 'Coordination of available COA, specifications and relevant technical documentation, as applicable.',
    icon: FileText,
    productOption: 'General Enquiry',
  },
  {
    num: '05',
    title: 'Supply and Export Coordination',
    desc: 'Supporting product supply requirements and export-related coordination, subject to product, destination and regulatory requirements.',
    icon: Ship,
    productOption: 'Export / Supply Enquiry',
  },
  {
    num: '06',
    title: 'Business and Industry Collaboration',
    desc: 'Working with pharmaceutical manufacturers, formulation companies, R&D teams and procurement professionals to understand requirements and explore business opportunities.',
    icon: Handshake,
    productOption: 'General Enquiry',
  },
];

export type Category = {
  id: string;
  num: string;
  name: string;
  desc: string;
  image: string;
  alt: string;
  productOption: string;
  homeSize: 'feature' | 'stack' | 'wide' | 'narrow' | 'standard';
  cardSize: 'wide' | 'tall' | 'standard';
};

export const categories: Category[] = [
  {
    id: 'apis',
    num: '01',
    name: 'APIs',
    desc: 'Active Pharmaceutical Ingredients for pharmaceutical development and commercial requirements.',
    image: '/images/api-powder.jpg',
    alt: 'Representative image of a gloved analyst handling white pharmaceutical powder in a laboratory',
    productOption: 'APIs',
    homeSize: 'feature',
    cardSize: 'wide',
  },
  {
    id: 'finished-formulations',
    num: '02',
    name: 'Finished Formulations',
    desc: 'Finished pharmaceutical dosage forms with supporting documentation where available.',
    image: '/images/formulations.jpg',
    alt: 'Representative image of a pharmaceutical packaging line handling finished formulations',
    productOption: 'Finished Formulations',
    homeSize: 'stack',
    cardSize: 'standard',
  },
  {
    id: 'excipients',
    num: '03',
    name: 'Excipients',
    desc: 'Pharmaceutical excipients for formulation development and production requirements.',
    image: '/images/excipient-powder.jpg',
    alt: 'Representative image of fine white powder on a dark surface',
    productOption: 'Excipients',
    homeSize: 'stack',
    cardSize: 'standard',
  },
  {
    id: 'pharmaceutical-pellets',
    num: '04',
    name: 'Pharmaceutical Pellets',
    desc: 'Pellets supporting pharmaceutical formulation requirements.',
    image: '/images/pellets.jpg',
    alt: 'Representative macro image of small white granules',
    productOption: 'Pharmaceutical Pellets',
    homeSize: 'wide',
    cardSize: 'tall',
  },
  {
    id: 'api-impurities',
    num: '05',
    name: 'API Impurities',
    desc: 'Materials for analytical testing, research and quality applications.',
    image: '/images/vials-line.jpg',
    alt: 'Representative image of small sample vials on an analytical laboratory line',
    productOption: 'API Impurities',
    homeSize: 'narrow',
    cardSize: 'standard',
  },
  {
    id: 'reference-standards',
    num: '06',
    name: 'Reference Standards',
    desc: 'Reference materials for analytical testing and quality control.',
    image: '/images/lab-glassware.jpg',
    alt: 'Representative image of laboratory glassware and reagent bottles on analytical shelving',
    productOption: 'Reference Standards',
    homeSize: 'standard',
    cardSize: 'standard',
  },
];

export const qualityPoints: Array<
  IconItem & { num: string; title: string; desc: string }
> = [
  {
    num: '01',
    title: 'Manufacturing Infrastructure',
    desc: 'Own facility supporting in-house API intermediate manufacturing.',
    icon: Factory,
  },
  {
    num: '02',
    title: 'GMP Facility',
    desc: 'GMP facility infrastructure within our manufacturing operations.',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Product Specifications',
    desc: 'Attention to product specifications and defined requirements.',
    icon: ClipboardCheck,
  },
  {
    num: '04',
    title: 'Quality-Oriented Practices',
    desc: 'Structured operational practices with a focus on quality.',
    icon: Gauge,
  },
  {
    num: '05',
    title: 'Technical Documentation',
    desc: 'Coordination of available technical documentation, as applicable.',
    icon: FileText,
  },
];

export const industries = [
  {
    num: '01',
    title: 'Pharmaceutical Manufacturers',
    desc: 'Product and API intermediate requirements.',
    image: '/images/sterile-facility.jpg',
    alt: 'Representative image of operators inside a sterile pharmaceutical manufacturing facility',
  },
  {
    num: '02',
    title: 'Formulation Companies',
    desc: 'Pharmaceutical product and excipient requirements.',
    image: '/images/formulations.jpg',
    alt: 'Representative image of a pharmaceutical formulation and packaging operation',
  },
  {
    num: '03',
    title: 'Research and Development Organisations',
    desc: 'Product enquiries and relevant material requirements.',
    image: '/images/lab-analysts-2.jpg',
    alt: 'Representative image of analysts working with laboratory instrumentation',
  },
  {
    num: '04',
    title: 'Procurement and Quality Teams',
    desc: 'Product information, specifications and available technical documentation.',
    image: '/images/vials-line.jpg',
    alt: 'Representative image of sample vials prepared for analytical testing',
  },
];

export const values: Array<IconItem & { num: string; title: string; desc: string }> = [
  {
    num: '01',
    title: 'Quality',
    desc: 'Attention to product specifications and quality-oriented practices.',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Integrity',
    desc: 'Transparent, professional and dependable communication.',
    icon: Handshake,
  },
  {
    num: '03',
    title: 'Reliability',
    desc: 'Consistent support for product and manufacturing requirements.',
    icon: BadgeCheck,
  },
  {
    num: '04',
    title: 'Customer Focus',
    desc: 'Understanding the requirement before recommending a pathway.',
    icon: Users,
  },
  {
    num: '05',
    title: 'Continuous Improvement',
    desc: 'A forward-looking approach to capabilities and processes.',
    icon: TrendingUp,
  },
];

export const approachPillars: Array<IconItem & { title: string; desc: string }> = [
  {
    title: 'Manufacturing capability',
    desc: 'In-house API intermediate manufacturing at our own facility.',
    icon: Factory,
  },
  {
    title: 'Product accessibility',
    desc: 'A broader pharmaceutical portfolio through sourcing capabilities.',
    icon: Boxes,
  },
  {
    title: 'Attention to specifications',
    desc: 'Product understanding and quality-oriented practices.',
    icon: ClipboardCheck,
  },
  {
    title: 'Dependable communication',
    desc: 'Professional coordination and long-term business relationships.',
    icon: Workflow,
  },
];

export const placeholderFields = [
  'Product name',
  'Chemical name',
  'CAS number',
  'Molecular formula',
  'Grade / specification',
  'Available documentation',
];

export const valueLabels = {
  pending: 'To be confirmed',
};
