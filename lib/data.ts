export type TopProduct = {
  name: string;
  description: string;
  tag: string;
  image: string;
  imageFit?: "cover" | "contain";
};

export const topProducts: TopProduct[] = [
  {
    name: "High Speed Bread Slicer",
    description:
      "Designed for commercial bakeries and bread manufacturing units, it speeds up slicing and prepares bread for packaging and distribution.",
    tag: "BEST SELLER",
    image: "/high-speed-bread-slicer.webp",
  },
  {
    name: "High Speed Toast Slicer",
    description:
      "Built for bakeries and food units that manufacture toast, it provides dedicated equipment for regular toast slicing.",
    tag: "POPULAR",
    image: "/high-speed-toast-slicer.webp",
  },
  {
    name: "Gravity Bread Slicer",
    description:
      "Uses a gravity-based feeding mechanism, making it a good option for businesses that need specialized bread slicing equipment.",
    tag: "COMPACT",
    image: "/gravity-slicer.webp",
  },
  {
    name: "Cake Slicing Machine",
    description:
      "Cuts cakes into portions for packaging, handling and display, suited to commercial bakeries with regular cake production.",
    tag: "PRECISION",
    image: "/high-speed-cake-slicer.webp",
  },
  {
    name: "Round Roll Slicing Machine",
    description: "A dedicated solution for slicing round rolls and similar round bakery products.",
    tag: "SPECIALIST",
    image: "/High-Speed-Round-Roll-Toast-Slicing-Machine.webp",
  },
  {
    name: "Bakery Projects & Consultancy",
    description:
      "We help you plan a new bakery unit, from understanding your equipment needs to setting up production.",
    tag: "CONSULTANCY",
    image: "/consultaion.webp",
    imageFit: "contain",
  },
];

export const faqs = [
  {
    q: "Which is a reliable bakery machine manufacturer in Delhi NCR?",
    a: "J. S. Engineering is an established bakery machine manufacturer in Delhi NCR with a legacy dating back to 1948. It offers specialized bakery slicing machines and bakery project consultancy.",
  },
  {
    q: "Where can I find a bakery machine manufacturer in Delhi?",
    a: "J. S. Engineering is located at C-57, Wazirpur Industrial Area, Delhi – 110052. It manufactures machinery for commercial bakeries and food-processing businesses.",
  },
  {
    q: "What types of bakery machines does J. S. Engineering offer?",
    a: "High Speed Bread Slicers, High Speed Toast Slicers, Gravity Bread Slicers, Cake Slicing Machines and Round Roll Slicing Machines.",
  },
  {
    q: "Which machine is best for commercial bread slicing?",
    a: "A High Speed Bread Slicer is made for commercial bread slicing. The right choice depends on your bread dimensions, production capacity and slicing requirements.",
  },
  {
    q: "Does J. S. Engineering manufacture toast slicing machines?",
    a: "Yes. We offer High Speed Toast Slicers for bakeries and food units that need dedicated toast slicing equipment.",
  },
  {
    q: "What is a Gravity Bread Slicer used for?",
    a: "It slices bread using a gravity-based feeding mechanism and suits bakeries that want specialized bread slicing equipment.",
  },
  {
    q: "Which machine is used for cake slicing in bakeries?",
    a: "A Cake Slicing Machine cuts cakes into portions for handling, packaging and display.",
  },
  {
    q: "How many years of experience does J. S. Engineering have?",
    a: "More than 75 years. The company was founded in 1948 by S. Jaswant Singh Sohal and has continued across three generations.",
  },
  {
    q: "Does J. S. Engineering provide bakery project consultancy?",
    a: "Yes. Our Bakery Projects & Consultancy service helps you understand your machinery requirements and plan your production setup.",
  },
  {
    q: "Why should I choose J. S. Engineering for bakery machinery?",
    a: "We offer a legacy since 1948, 5000+ machines delivered, a specialized slicing range and consultancy support, serving customers in India and abroad.",
  },
];

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Projects", href: "/#why" },
  { label: "Clients", href: "/#clients" },
  { label: "FAQ", href: "/#faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export const megaMenuLinks = [
  { label: "Bread Slicing Machines", href: "/#products" },
  { label: "Toast Slicing Machines", href: "/#products" },
  { label: "Gravity Bread Slicers", href: "/#products" },
  { label: "Cake Slicing Machines", href: "/#products" },
  { label: "Round Roll Slicing Machines", href: "/#products" },
  { label: "Small Bakery Equipment", href: "/#products" },
  { label: "Bakery Machinery", href: "/#products" },
  { label: "Project Consultancy", href: "/#expertise" },
];

export const clients = ["Britannia", "Modern Bread", "Harvest Gold", "Bonn", "Kitty Industries"];

export const testimonials = [
  {
    quote:
      "Consistent slicing performance and robust machine construction have made these machines a reliable part of our production process.",
    name: "Rajesh Malhotra",
    role: "Bakery Production Manager, Delhi",
    initial: "R",
  },
  {
    quote:
      "The slicing thickness stays accurate shift after shift, and the blades are straightforward to replace when needed.",
    name: "Suresh Kapoor",
    role: "Operations Head, Industrial Bakery",
    initial: "S",
  },
  {
    quote:
      "Their team helped us plan the full slicing line layout, not just supply a machine. That project support made the difference.",
    name: "Amrit Bakshi",
    role: "Director, Regional Bakery Chain",
    initial: "A",
  },
];

export const COMPANY = {
  name: "J. S. Engineering Company",
  shortName: "J. S. ENGINEERING",
  tagline: "Finest Quality Slicing Solutions Since 1948",
  phone: "+91 9811163270 | +91 9811163217",
  phoneHref: "tel:+919811163270",
  whatsappHref: "https://wa.me/919811163270",
  address: "C-57, Wazirpur Industrial Area, Delhi - 110052, India",
  location: "Delhi, India",
};

export const SITE_URL = "https://www.bakerymachinemanufacturer.com";

// Web3Forms keys are public by design; submissions go to the email tied to this key.
export const WEB3FORMS_ACCESS_KEY = "c3c42454-5713-4551-a131-34dec2597d6f";
