/**
 * Translations.
 * - Marathi is the page's default and lives directly in index.html.
 * - `en` holds English for every element marked data-i18n="key".
 * - `ui` holds strings that main.js builds at runtime, in both languages.
 */
window.SURUCHI_I18N = {
  en: {
    skip: "Skip to main content",
    brandSub: "Spl. Misal House Cafe",
    navHome: "Home",
    navAbout: "About",
    navMenu: "Menu",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navContact: "Contact",

    heroEyebrow: "A fiery taste of authenticity!",
    heroTitle: '<span class="hero-title-main">Suruchi</span> Special Misal House Cafe',
    heroTagline: "A taste that lingers, a meal that satisfies!",
    heroLead: "The fiery flavour of authentic Maharashtrian misal, the aroma of traditional spices, and joy in every bite!",
    ctaMenu: "View our menu",
    ctaVisit: "Visit us today",
    heroWhere: "Datta Mandir Road, Wakad, Pune",
    heroWhatsapp: "Order on WhatsApp",
    heroImgAlt: "Suruchi Special Misal — spicy tarri, farsan, onion, lemon and fresh pav",
    chipPriceLabel: "Misal Pav",

    aboutImgAlt: "Seating at Suruchi cafe with a mural of Shaniwar Wada and saffron flags",
    aboutCaption: "The true Marathi vibe of our cafe",
    aboutKicker: "About us",
    aboutTitle: "A tradition of taste, served with warmth!",
    aboutP1: "On Wakad's Datta Mandir Road, Suruchi is a favourite stop for misal lovers. Every plate stays true to Maharashtra's traditional taste — fiery tarri, crunchy farsan, finely chopped onion, fresh coriander and soft, fluffy pav.",
    aboutP2: "For us, misal isn't just a dish; it's morning energy, chats with friends and special time with family. That's why we focus on quality ingredients, cleanliness and heartfelt service — so you leave satisfied, and already planning your next visit.",
    statRating: "Google rating",
    statReviews: "customer reviews",
    statOpenVal: "8 AM",
    statOpen: "open every day from",
    statParcel: "Parcel available",

    menuKicker: "Menu",
    menuTitle: "Our Special Menu",
    menuLead: "Authentic Maharashtrian taste at pocket-friendly prices. Parcel available.",
    menuWa: "Order on WhatsApp",
    menuCall: "Call us",
    featuredTitle: "Our signature picks",

    whyKicker: "What makes us different",
    whyTitle: "Why choose us?",
    why1T: "Authentic Maharashtrian taste",
    why1D: "Traditional spices and fiery tarri — the mark of real misal.",
    why2T: "Fresh, quality ingredients",
    why2D: "Fresh vegetables, crunchy farsan and fresh pav, every time.",
    why3T: "Hygiene and quality",
    why3D: "A clean kitchen, a tidy space and quality in every plate.",
    why4T: "Heartfelt service",
    why4D: "A homely welcome and quick, smiling service.",
    why5T: "Special taste in every bite",
    why5D: "The same authentic flavour from the first bite to the last.",

    galleryKicker: "Gallery",
    galleryTitle: "Our Specialities",
    g1: "Suruchi Special Misal",
    g2: "Our cafe",
    g3: "Fiery tarri",
    g4: "Fresh pav",
    g5: "Farsan, onion and coriander",
    g6: "Vada Sample",

    reviewsKicker: "Reviews",
    reviewsTitle: "What our guests say",
    ratingHeading: "A taste shaped by our guests' love",
    ratingText: "Read every genuine review our guests have left on Google — and do share your own experience.",
    ratingRead: "Read reviews on Google",
    ratingWrite: "Leave a review",

    contactKicker: "Visit us today",
    contactTitle: "Contact Us",
    contactLead: "Hot misal is waiting for you — come, taste and leave happy!",
    cAddress: "Address",
    cDirections: "Get directions",
    cHours: "Hours",
    cPhone: "Phone",
    cPhoneNote: "Call for orders and enquiries",
    cWhatsapp: "Order on WhatsApp",
    cParcel: "Parcel available",
    cEmail: "Email",
    cSocial: "Social media",

    footerFeel: "Maharashtra's authentic taste, in Suruchi's special style!",
    footerLinks: "Quick links",
    footerVisit: "Visit",
    footerCopy: "Suruchi Special Misal House Cafe. All rights reserved.",

    waFab: "Order on WhatsApp"
  },

  ui: {
    mr: {
      ask: "विचारा",
      parcel: "पार्सल सुविधा उपलब्ध",
      priceNote: "दर मेन्यू बोर्डनुसार; बदलू शकतात. अचूक दरासाठी काउंटरवर विचारा.",
      all: "सर्व",
      signature: "खास",
      spicy: "झणझणीत",
      openNow: "आत्ता सुरू आहे",
      closedNow: "आत्ता बंद आहे — सकाळी ८ वाजता उघडेल",
      ratingLabel: (n) => `Google वर ${n}+ अभिप्राय`,
      ratingSub: (n) => `Google वरील ${n}+ अभिप्रायांवर आधारित`,
      reviewCount: (n) => `${n}+`,
      waGeneric: "नमस्कार सुरुची! मला ऑर्डर द्यायची आहे.",
      langBtn: "EN",
      langAria: "Switch to English",
      menuOpen: "मेन्यू उघडा",
      menuClose: "मेन्यू बंद करा"
    },
    en: {
      ask: "Ask",
      parcel: "Parcel facility available",
      priceNote: "Prices as per our menu board and subject to change. Please confirm at the counter.",
      all: "All",
      signature: "Signature",
      spicy: "Spicy",
      openNow: "Open now",
      closedNow: "Closed now — opens at 8 AM",
      ratingLabel: (n) => `${n}+ reviews on Google`,
      ratingSub: (n) => `Based on ${n}+ Google reviews`,
      reviewCount: (n) => `${n}+`,
      waGeneric: "Hello Suruchi! I'd like to place an order.",
      langBtn: "मराठी",
      langAria: "मराठीत पहा",
      menuOpen: "Open menu",
      menuClose: "Close menu"
    }
  }
};
