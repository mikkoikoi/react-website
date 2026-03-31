export const footerData = {
  logo: "NAKAMA",
  tagline: "When you're hungry, EAT!",
  columns: [
    {
      id: 1,
      title: "Quick Links",
      links: [
        { id: 1, label: "Menu", href: "#menu" },
        { id: 2, label: "About Us", href: "#about" },
        { id: 3, label: "Gallery", href: "#gallery" },
      ],
    },
    {
      id: 2,
      title: "Visit Us",
      links: [
        { id: 1, label: "Location", href: "#contact" },
        { id: 2, label: "Opening Hours", href: "#contact" },
        { id: 3, label: "Events", href: "#events" },
      ],
    },
    {
      id: 3,
      title: "Connect",
      links: [
        { id: 1, label: "Instagram", href: "https://instagram.com/nakama.pwt" },
        { id: 2, label: "WhatsApp", href: "https://wa.me/6285119617039" },
        { id: 3, label: "Reviews", href: "#reviews" },
      ],
    },
  ],
  socialLinks: [
    { id: 1, platform: "Instagram", icon: "instagram", href: "https://instagram.com/nakama.pwt" },
    { id: 2, platform: "WhatsApp", icon: "whatsapp", href: "https://wa.me/6285119617039" },
    { id: 3, platform: "TikTok", icon: "tiktok", href: "https://tiktok.com" },
  ],
  copyright: `© ${new Date().getFullYear()} NAKAMA Cafe & Resto. All rights reserved.`,
}
