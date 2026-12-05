/**
 * Suruchi Spl Misal House Cafe — business configuration
 * -----------------------------------------------------
 * This is the ONE place to update contact details, hours and links.
 * Everything on the page that shows a phone number, address, hours,
 * WhatsApp link or social link reads from here.
 *
 * Also update the JSON-LD block in index.html <head> if you change the
 * address, phone or hours, so Google sees the same details.
 */
window.SURUCHI_CONFIG = {
  name: {
    mr: "सुरुची स्पेशल मिसळ हाऊस कॅफे",
    en: "Suruchi Spl Misal House Cafe"
  },
  tagline: {
    mr: "स्वाद रेंगाळणाऱ्या, क्षुधा तृप्त करणारा!",
    en: "A taste that lingers, a meal that satisfies!"
  },

  // Phone in international format, digits only (used for tel: links)
  phone: "+917066595005",
  phoneDisplay: "+91 70665 95005",

  // WhatsApp number, digits only with country code (no +, no spaces).
  // ⚠️ Confirm with the owner that this number is on WhatsApp.
  whatsapp: "917066595005",

  email: "dhruvanshfoods@gmail.com",

  address: {
    mr: "दुकान क्र. ७, ओरियाना क्रेस्ट, दत्त मंदिर रोड, वाकड, पुणे – ४११०५७",
    en: "Shop No. 7, Oriana Crest, Datta Mandir Road, Wakad, Pune – 411057",
    // Full survey-number address, as provided by the owner
    full: "S.No-173/1/2/A and 174/1/5, Shop No. 7, Oriana Crest, Datta Mandir Road, Wakad, Pune 411057, Maharashtra, India",
    landmark: {
      mr: "ड्राय फ्रूट हाऊसच्या शेजारी",
      en: "Beside Dry Fruit House"
    }
  },

  // Opening hours (from the Google Business listing, Dec 2026)
  hours: {
    mr: "दररोज सकाळी ८:०० ते रात्री ८:४५",
    en: "Open daily, 8:00 AM – 8:45 PM",
    opens: "08:00",
    closes: "20:45"
  },

  // Google Maps
  map: {
    lat: 18.6008395,
    lng: 73.7637163,
    // Opens the Google Business listing (reviews, directions)
    placeUrl: "https://maps.google.com/?cid=9486031561148016164",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Suruchi+Spl+Misal+House+Cafe,+Datta+Mandir+Road,+Wakad,+Pune",
    embedUrl:
      "https://maps.google.com/maps?q=Suruchi%20Spl%20Misal%20House%20Cafe%2C%20Datta%20Mandir%20Road%2C%20Wakad%2C%20Pune&z=16&output=embed"
  },

  // Google rating shown in the reviews section.
  // Update occasionally from the Google listing (last checked: 5 Dec 2026).
  google: {
    rating: 4.6,
    reviewCount: 580,

    // Star breakdown and most-mentioned topics, as shown on the Google listing
    // (checked 5 Dec 2026). Update occasionally; leave empty to hide.
    breakdown: { 5: 466, 4: 62, 3: 16, 2: 8, 1: 28 },
    topics: [
      { mr: "मिसळ", en: "Misal", count: 137 },
      { mr: "वडापाव", en: "Vada pav", count: 24 },
      { mr: "बटाटा भजी", en: "Batata bhaji", count: 15 },
      { mr: "सोलकढी", en: "Solkadhi", count: 7 },
      { mr: "वडा सॅम्पल", en: "Vada sample", count: 4 },
      { mr: "मँगो लस्सी", en: "Mango lassi", count: 4 },
      { mr: "बन मस्का", en: "Bun maska", count: 3 }
    ],
    // What reviewers praise most, summarised in our own words (not quotes).
    highlights: [
      { icon: "flame", mr: { t: "झणझणीत, पण संतुलित मिसळ", d: "अनेक ग्राहक मिसळीतील तिखटपणा आणि चवीच्या परफेक्ट समतोलाचं कौतुक करतात." },
        en: { t: "Fiery yet balanced misal", d: "Many guests praise how the misal balances heat and flavour." } },
      { icon: "heart", mr: { t: "आपुलकीची सेवा", d: "मालक आणि स्टाफच्या नम्र, तत्पर सेवेचा उल्लेख वारंवार होतो." },
        en: { t: "Warm, quick service", d: "The humble owner and friendly staff come up again and again." } },
      { icon: "shield", mr: { t: "स्वच्छ, हवेशीर जागा", d: "स्वच्छतेचं आणि मोकळ्या वातावरणाचं कौतुक; काहींना जुनी मराठी गाणीही आवडली." },
        en: { t: "Clean, airy space", d: "Guests note the hygiene and open, airy feel; some even mention the old Marathi songs." } },
      { icon: "bowl", mr: { t: "कुटुंबासोबत नाश्त्यासाठी", d: "मित्र-परिवारासोबत मिसळ आणि नाश्त्यासाठी आवडतं ठिकाण." },
        en: { t: "Family breakfast favourite", d: "A go-to spot for misal and breakfast with family and friends." } }
    ],
    checkedOn: { mr: "५ डिसेंबर २०२६", en: "5 Dec 2026" },

    // ---- Live "top reviews" via Google Places API (official, with attribution) ----
    // 1. Google Cloud console → enable "Maps JavaScript API" and "Places API (New)".
    // 2. Create an API key. Restrict it: HTTP referrers = https://ashokarbad.github.io/*
    //    (plus your custom domain if any); API restrictions = the two APIs above.
    // 3. Paste the key below. Leave "" to just show the rating card + link.
    apiKey: "",
    // Optional: the Place ID (starts with "ChIJ"). If blank, it is looked up once from
    // searchQuery and printed in the browser console so you can paste it here.
    placeId: "",
    searchQuery: "Suruchi Spl Misal House Cafe, Datta Mandir Road, Wakad, Pune",
    topReviews: 3,   // how many review cards to show (Google returns up to 5)
    minRating: 4     // only show reviews with at least this many stars
  },

  // Leave a link empty ("") to hide that icon.
  social: {
    instagram: "https://www.instagram.com/suruchi_misal.house_cafe/",
    facebook: ""
  },

  parcelAvailable: true
};
