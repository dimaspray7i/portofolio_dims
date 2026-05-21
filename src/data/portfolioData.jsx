import { Code, LayoutTemplate, Database, Smartphone, Palette, Globe, Server, Terminal } from "lucide-react";

export const portfolioData = {
  personal: {
    name: "Dimas Prayogi",
    roles: ["Fullstack Web Developer", "Laravel Developer", "React Developer"],
    about: "Saya adalah pengembang web yang fokus pada pengembangan website modern menggunakan Laravel, React.js, PHP Native, dan MySQL. Saya memiliki pengalaman membuat dashboard admin, sistem CRUD, website responsive, debugging sistem, serta implementasi UI/UX modern. Saya memiliki semangat belajar tinggi dan tertarik pada pengembangan software serta teknologi modern.",
    stats: [
      { label: "Total Project", value: "20+" },
      { label: "Experience", value: "3+ Years" },
      { label: "Technologies", value: "15+" }
    ]
  },
  skills: [
    { name: "HTML5", level: 95, icon: <Globe size={24} /> },
    { name: "CSS3", level: 90, icon: <Palette size={24} /> },
    { name: "JavaScript", level: 85, icon: <Code size={24} /> },
    { name: "React.js", level: 80, icon: <LayoutTemplate size={24} /> },
    { name: "PHP", level: 85, icon: <Server size={24} /> },
    { name: "Laravel", level: 88, icon: <Terminal size={24} /> },
    { name: "MySQL", level: 82, icon: <Database size={24} /> },
    { name: "Tailwind CSS", level: 90, icon: <LayoutTemplate size={24} /> },
    { name: "GitHub", level: 85, icon: <Terminal size={24} /> },
    { name: "UI/UX Design", level: 75, icon: <Smartphone size={24} /> }
  ],
  projects: [
    {
      title: "Smart Class System",
      description: "Sistem sekolah berbasis Laravel dengan dashboard admin, CRUD siswa/guru, jadwal pelajaran, dan responsive design.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600",
      tech: ["Laravel", "MySQL", "Tailwind", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Website Penjualan Parfum",
      description: "E-commerce sederhana menggunakan PHP Native dengan fitur login, register, katalog produk, dan dashboard admin.",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600",
      tech: ["PHP Native", "MySQL", "CSS", "Bootstrap"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Sistem CRUD Bengkel",
      description: "Sistem manajemen bengkel dengan fitur customer, tracking service, transaksi, dan dashboard admin.",
      image: "https://images.unsplash.com/photo-1498887960847-2a5e46312788?auto=format&fit=crop&q=80&w=600",
      tech: ["Laravel", "MySQL", "Tailwind", "Alpine.js"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Modern React Dashboard",
      description: "Dashboard admin modern menggunakan React.js dan Tailwind CSS dengan statistik realtime, chart, responsive sidebar, dan dark mode.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
      tech: ["React.js", "Tailwind", "Framer Motion", "Recharts"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ],
  experiences: [
    {
      year: "2024 - Present",
      role: "Fullstack Web Developer",
      company: "Freelance",
      description: "Mengembangkan berbagai website portfolio, company profile, dan sistem informasi kustom untuk klien."
    },
    {
      year: "2023 - 2024",
      role: "Laravel Developer",
      company: "Tech Startup Agency",
      description: "Fokus pada backend development, optimasi database, dan pembuatan API menggunakan arsitektur RESTful."
    },
    {
      year: "2022 - 2023",
      role: "Frontend Developer (React.js)",
      company: "Digital Studio",
      description: "Membangun antarmuka interaktif dan responsif, mengimplementasikan desain UI/UX dari Figma ke dalam kode."
    }
  ],
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    whatsapp: "https://wa.me/6280000000000",
    discord: "https://discord.com/"
  }
};
