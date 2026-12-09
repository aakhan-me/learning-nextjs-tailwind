import {
  SiShopify,
  SiPhp,
  SiLaravel,
  SiWordpress,
  SiWoocommerce,
  SiWix,
  SiJoomla,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiGraphql,
  SiTailwindcss,
  SiPrisma,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiGit,
  SiFigma,
} from "react-icons/si";

export const skills = [
  { icon: SiShopify, text: "Shopify" },
  { icon: SiPhp, text: "PHP" },
  { icon: SiLaravel, text: "Laravel" },
  { icon: SiWordpress, text: "WordPress" },
  { icon: SiWoocommerce, text: "WooCommerce" },
  { icon: SiWix, text: "Wix" },
  { icon: SiJoomla, text: "Joomla" },
  { icon: SiTypescript, text: "TypeScript" },
  { icon: SiJavascript, text: "JavaScript" },
  { icon: SiNodedotjs, text: "Node.js" },
  { icon: SiReact, text: "React" },
  { icon: SiNextdotjs, text: "Next.js" },
  { icon: SiGraphql, text: "GraphQL" },
  { icon: SiTailwindcss, text: "Tailwind" },
  { icon: SiPrisma, text: "Prisma" },
  { icon: SiPostgresql, text: "PostgreSQL" },
  { icon: SiMysql, text: "MySQL" },
  { icon: SiDocker, text: "Docker" },
  { icon: SiGit, text: "Git" },
  { icon: SiFigma, text: "Figma" },
];

export interface Project {
  title: string;
  description: string;
  link: string;
  tags: any[];
}

const tag = (name: string, color: string) => ({ name, color });
const B = "blue-text-gradient", O = "orange-text-gradient", P = "pink-text-gradient", G = "green-text-gradient";

export const projects: Project[] = [
  {
    title: "NOBL Travel – Shopify Plus apps & checkout",
    description:
      "Custom Shopify app that prices UPS shipping at checkout from a warehouse packing and nesting engine, with backup rates and admin pages operations staff run without code. Four Shopify Functions, a Checkout UI extension, a theme app extension, plus multi-store image tools and Dawn/Prestige theme work across four regional stores.",
    link: "https://nobltravel.com/",
    tags: [tag("shopifyfunctions", B), tag("checkoutui", O), tag("reactrouter", P), tag("polaris", G), tag("prisma", B), tag("liquid", O)],
  },
  {
    title: "Flo Pilates – landing pages & subscriptions",
    description:
      "A/B test arms, landing pages and quiz end cards built from Figma on a customized Prestige theme, with end cards tied to Appstle subscription plans.",
    link: "https://pilatesflo.com/",
    tags: [tag("shopify", B), tag("liquid", O), tag("prestige", P), tag("appstle", G)],
  },
  {
    title: "MCode – motivation assessment platform",
    description: "Built the motivation assessment product: assessments, results and account flows.",
    link: "https://motivationcode.com/",
    tags: [tag("laravel", B), tag("tailwind", O), tag("javascript", P)],
  },
  {
    title: "Essence",
    description: "Full-stack developer on a custom WordPress theme and plugins for a national media brand.",
    link: "https://www.essence.com/",
    tags: [tag("php", B), tag("wordpress", O), tag("customtheme", P), tag("customplugin", G)],
  },
  {
    title: "U.S. Dermatology Partners",
    description: "Custom WordPress CMS, theme and back-end features for a multi-state dermatology network.",
    link: "https://usdermatologypartners.com/",
    tags: [tag("php", B), tag("wordpress", O), tag("customtheme", P)],
  },
  {
    title: "Cointelegraph Jobs",
    description: "Job board built on a custom WordPress theme and plugins.",
    link: "https://jobs.cointelegraph.com/",
    tags: [tag("php", B), tag("wordpress", O), tag("customplugin", G)],
  },
  {
    title: "Proven Optic",
    description: "Shopify theme development with custom functionality on the Superstore theme.",
    link: "https://provenoptic.com/",
    tags: [tag("shopify", B), tag("liquid", O), tag("superstore", P)],
  },
  {
    title: "Stache Cups",
    description: "Shopify theme development with a custom homepage and custom functionality.",
    link: "https://www.stachecups.com/",
    tags: [tag("shopify", B), tag("liquid", O), tag("customtheme", P)],
  },
  {
    title: "Lahore Cloth",
    description: "Shopify theme development with custom functionality on the Ella theme.",
    link: "https://lahorecloth.com/",
    tags: [tag("shopify", B), tag("liquid", O), tag("ella", P)],
  },
  {
    title: "RUDIS",
    description: "Developer on the Shopify storefront for a wrestling gear brand.",
    link: "https://rudis.com/",
    tags: [tag("shopify", B), tag("liquid", O)],
  },
];

export interface WorkExperience {
  company: string;
  logo: string;
  position: string;
  description: string;
  years: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Nysonian Inc. (NOBL Travel, Flo Pilates)",
    logo: "/nysonian.webp",
    position: "Vertical Lead (Shopify & WordPress)",
    description:
      "Vertical Lead (Shopify & WordPress). Built custom Shopify apps (React Router, Polaris, Prisma, PostgreSQL), four Shopify Functions, a Checkout UI extension and a theme app extension; built multi-store image tools on the GraphQL Admin API; customized Dawn and Prestige themes across four regional stores; built A/B test arms and landing pages from Figma.",
    years: "Jun 2026 - Dec 2026",
  },
  {
    company: "Ikonic Solutions",
    logo: "/ikonic.webp",
    position: "Team Lead – PHP, WordPress & Shopify",
    description:
      "Team Lead – PHP, WordPress & Shopify. Led a 15-person team of developers, designers and QA delivering WordPress, WooCommerce and Shopify projects for US and Canadian clients, with 12–15 projects running at once. Built custom WordPress themes and plugins and Shopify themes.",
    years: "Oct 2024 - Mar 2026",
  },
  {
    company: "Jut-So",
    logo: "/jutso.webp",
    position: "Senior Software Engineer",
    description: "Senior Software Engineer. Built web applications with PHP, Laravel and JavaScript; built and optimized REST APIs and back-end services.",
    years: "Jun 2024 - Oct 2024",
  },
  {
    company: "Megatron Technologies",
    logo: "/megatron.svg",
    position: "Technical Lead / Project Manager",
    description: "Technical Lead / Project Manager. Led front-end and back-end teams across concurrent eCommerce and web projects; set development, QA and deployment practices.",
    years: "Sep 2023 - Jun 2024",
  },
  {
    company: "Gubloo Technologies",
    logo: "/gubloo.png",
    position: "Senior Software Engineer",
    description: "Senior Software Engineer. Led development of web applications and eCommerce systems.",
    years: "Oct 2022 - Dec 2023",
  },
  {
    company: "Strategic Systems International",
    logo: "/ssi.jpg",
    position: "Principal Software Engineer",
    description: "Principal Software Engineer. Provided technical leadership across multiple projects; mentored developers and enforced coding standards.",
    years: "Feb 2021 - Oct 2022",
  },
  {
    company: "Embrace IT Pakistan",
    logo: "/embraceit.jpeg",
    position: "Software Engineer",
    description: "Software Engineer. Delivered full-stack web solutions, custom WordPress builds and eCommerce features, working directly with clients.",
    years: "Feb 2018 - Feb 2021",
  },
  {
    company: "iPlex Technologies",
    logo: "/iplex.jpeg",
    position: "Senior Web Developer",
    description: "Senior Web Developer. Built custom WordPress themes and plugins; maintained and optimized eCommerce platforms.",
    years: "Aug 2013 - Feb 2018",
  },
  {
    company: "Riphah International University",
    logo: "/riphah.jpg",
    position: "Student",
    description: "BS Software Engineering, Riphah International University, Islamabad.",
    years: "2009 - 2012",
  },
];

export const aboutYou = {
  name: "Awais Ahmed Khan",
  phone: "+923335213118",
  description:
    "Full Stack Web Developer. Remote (UTC+5) or on-site in Islamabad / Rawalpindi.",
  yearsOfExperience: "10+ years",
  location: "Islamabad, Pakistan",
  email: "awaiskhan_yousufzai@hotmail.com",
};

export const logoText = "@aakhan";

export const marketingHeadlines = {
  mainHeadline: "Full Stack Web Developer | 10+ Years Experience",
  subHeadline:
    "I build and maintain websites and eCommerce stores end to end: custom themes and plugins, apps, integrations and back-end systems. I work across Shopify (custom apps, Shopify Functions, checkout extensions and Online Store 2.0 themes), WordPress and WooCommerce (custom themes and plugins), Wix and Joomla, as well as custom PHP/Laravel and JavaScript applications. Over 10+ years I have delivered for US and Canadian clients, including Essence, U.S. Dermatology Partners, Cointelegraph and NOBL Travel, and led delivery teams of up to 15 people. Stack: PHP, Laravel, JavaScript, TypeScript, Node.js, React, Next.js, Tailwind CSS, MySQL and PostgreSQL.",
};

export const websiteMetadata = {
  title: "Awais Ahmed Khan | Full Stack Web Developer",
  description:
    "Full stack web developer with 10+ years building websites and eCommerce stores on Shopify, WordPress, WooCommerce, Wix and Joomla, plus custom PHP/Laravel and JavaScript applications.",
};
