export const mockAnalytics = {
  overview: {
    visitors: 12453,
    uniqueVisitors: 8902,
    sessions: 15302,
    pageViews: 32140,
    leads: 184,
    conversionRate: 1.48
  },
  recentActivity: [
    { id: 1, type: "project_view", message: "Visitor viewed project 'Ofoq'", time: "2 minutes ago" },
    { id: 2, type: "lead", message: "New lead received from Contact page", time: "15 minutes ago" },
    { id: 3, type: "cta_click", message: "Visitor clicked 'WhatsApp' CTA", time: "1 hour ago" },
    { id: 4, type: "page_view", message: "High traffic detected on /ar/work", time: "3 hours ago" },
    { id: 5, type: "lead", message: "New lead received from Home page", time: "5 hours ago" }
  ],
  topPages: [
    { path: "/ar", views: 1842, unique: 1520, avgDuration: "1:24", trend: "+12%" },
    { path: "/ar/work", views: 1203, unique: 940, avgDuration: "2:10", trend: "+5%" },
    { path: "/ar/work/ofoq", views: 841, unique: 602, avgDuration: "3:45", trend: "+24%" },
    { path: "/ar/contact", views: 394, unique: 310, avgDuration: "0:50", trend: "-2%" },
    { path: "/en", views: 312, unique: 280, avgDuration: "1:15", trend: "+1%" }
  ],
  visitorsOverTime: [
    { date: "Oct 1", visitors: 420 },
    { date: "Oct 2", visitors: 380 },
    { date: "Oct 3", visitors: 490 },
    { date: "Oct 4", visitors: 510 },
    { date: "Oct 5", visitors: 460 },
    { date: "Oct 6", visitors: 620 },
    { date: "Oct 7", visitors: 590 }
  ]
};

export const mockProjects = [
  { id: "1", title: "Ofoq", client: "Ofoq", category: "Branding", year: "2023", status: "Published", featured: true, updated: "2023-10-15" },
  { id: "2", title: "TechNova", client: "TechNova Solutions", category: "Web Design", year: "2023", status: "Published", featured: false, updated: "2023-09-22" },
  { id: "3", title: "Aura", client: "Aura Boutique", category: "Marketing", year: "2024", status: "Draft", featured: false, updated: "2024-01-05" },
  { id: "4", title: "Lumina", client: "Lumina Co", category: "Branding", year: "2024", status: "Published", featured: true, updated: "2024-02-18" }
];

export const mockTeam = [
  { id: "1", name: "Ahmed Yassin", role: "Creative Director", locale: "ar", visibility: true, order: 1 },
  { id: "2", name: "Sarah Connor", role: "Lead Designer", locale: "en", visibility: true, order: 2 },
  { id: "3", name: "Omar Hassan", role: "Marketing Strategist", locale: "ar", visibility: false, order: 3 }
];

export const mockLeads = [
  { id: "1", name: "Mohamed Ali", company: "RetailCo", service: "Branding", status: "New", source: "Organic", date: "2024-02-28", locale: "ar" },
  { id: "2", name: "Emma Smith", company: "TechStart", service: "Web Design", status: "Contacted", source: "Referral", date: "2024-02-27", locale: "en" },
  { id: "3", name: "Youssef Ibrahim", company: "Local Eats", service: "Marketing", status: "Qualified", source: "Social Media", date: "2024-02-25", locale: "ar" },
  { id: "4", name: "John Doe", company: "Global Inc", service: "Branding", status: "Won", source: "Direct", date: "2024-02-20", locale: "en" },
  { id: "5", name: "Spam Bot", company: "-", service: "Other", status: "Spam", source: "Direct", date: "2024-02-19", locale: "en" }
];
