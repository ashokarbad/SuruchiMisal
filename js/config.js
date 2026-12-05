/**
 * CONFIG: the only place business details live.
 * Leave a field "" (or an empty list) to HIDE that block on the site.
 * Never put a number here that the owner has not confirmed.
 *
 * If you change address, phone or hours, also update the JSON-LD
 * block in index.html <head>.
 */
window.SURUCHI_CONFIG = {
  brand: { mr: "सुरुची स्पेशल मिसळ हाऊस कॅफे", en: "Suruchi Spl Misal House Cafe" },
  tagline: { mr: "स्वाद रेंगाळणाऱ्या, क्षुधा तृप्त करणारा!", en: "A taste that lingers, a meal that satisfies!" },
  area: { mr: "वाकड, पुणे", en: "Wakad, Pune" },

  address: {
    mr: "दुकान क्र. ७, ओरियाना क्रेस्ट, दत्त मंदिर रोड, वाकड, पुणे ४११०५७",
    en: "Shop No. 7, Oriana Crest, Datta Mandir Road, Wakad, Pune 411057",
    full: "S.No-173/1/2/A and 174/1/5, Shop No. 7, Oriana Crest, Datta Mandir Road, Wakad, Pune 411057, Maharashtra, India",
    short: { mr: "दत्त मंदिर रोड, वाकड", en: "Datta Mandir Rd, Wakad" },
    landmark: { mr: "ड्राय फ्रूट हाऊसच्या शेजारी", en: "Beside Dry Fruit House" }
  },

  mapsUrl: "https://maps.google.com/?cid=9486031561148016164",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Suruchi+Spl+Misal+House+Cafe,+Datta+Mandir+Road,+Wakad,+Pune",

  phone: "+917066595005",
  phoneDisplay: "+91 70665 95005",
  whatsapp: "917066595005", // ⚠️ confirm this number is on WhatsApp
  email: "dhruvanshfoods@gmail.com",

  zomatoUrl: "", // blank = hidden
  swiggyUrl: "", // blank = hidden (add the exact Swiggy listing link)
  instagramUrl: "https://www.instagram.com/suruchi_misal.house_cafe/",

  // 24h "HH:MM-HH:MM", or "closed". From the Google listing (Dec 2026).
  timezone: "Asia/Kolkata",
  hours: {
    mon: "08:00-20:45",
    tue: "08:00-20:45",
    wed: "08:00-20:45",
    thu: "08:00-20:45",
    fri: "08:00-20:45",
    sat: "08:00-20:45",
    sun: "08:00-20:45"
  },

  sinceYear: "", // blank = not shown

  // Public Google rating (checked 5 Dec 2026). Set rating to 0 to hide.
  google: { rating: 4.6, reviewCount: 580 },

  // Only owner-confirmed numbers. Empty = Stats section hidden.
  realStats: [],
  // Only genuine reviews, used with permission: { text: {mr, en}, author, source }
  // Empty = Reviews section hidden.
  realReviews: [],

  // Hero slider: real signature dishes (ids from menu-data.js)
  signature: [
    { id: "misal-pav",    word: "MISAL",  image: "plate-misal",  bg: "#6a0b07", glow: "#e0471f", accent: "#f8d800", floats: ["farsan", "onion", "lemon", "coriander"] },
    { id: "vada-sample",  word: "SAMPLE", image: "plate-sample", bg: "#b5351a", glow: "#ffb02e", accent: "#ffe27a", floats: ["chilli", "coriander", "farsan", "onion"] },
    { id: "batata-bhaji", word: "BHAJI",  image: "plate-bhaji",  bg: "#2b5f27", glow: "#f2c230", accent: "#f8d800", floats: ["chilli", "lemon", "pav", "coriander"] }
  ]
};
