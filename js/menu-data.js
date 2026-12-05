/**
 * MENU: single source of truth for dishes and prices.
 * Prices from the in-store menu board (dine-in, Dec 2026).
 *
 * price      ₹ number, or null → shows "विचारा / Ask"
 * veg        true shows the green veg mark
 * jain       true shows a "Jain" tag (only if the owner confirms)
 * spice      0–5 chillies (⚠️ owner to confirm the levels)
 * signature  small "खास" badge
 * available  false hides the item
 */
window.SURUCHI_MENU = {
  currency: "₹",
  categories: [
    {
      id: "misal", mr: "मिसळ स्पेशल", en: "Misal Special",
      items: [
        { id: "misal-pav", mr: "सुरुची स्पेशल मिसळ पाव", en: "Suruchi Special Misal Pav",
          descMr: "झणझणीत तर्री, कुरकुरीत फरसाण, कांदा, कोथिंबीर, लिंबू आणि ताजे पाव.",
          descEn: "Fiery tarri, crunchy farsan, onion, coriander, lemon and fresh pav.",
          price: 90, veg: true, spice: 4, signature: true },
        { id: "vada-sample", mr: "वडा सॅम्पल", en: "Vada Sample",
          descMr: "गरमागरम बटाटा वडा, झणझणीत सॅम्पल आणि फरसाण.",
          descEn: "Hot batata vada in spicy sample (tarri), topped with farsan.",
          price: 60, veg: true, spice: 4 }
      ]
    },
    {
      id: "nashta", mr: "नाश्ता", en: "Snacks",
      items: [
        { id: "batata-bhaji", mr: "बटाटा भजी", en: "Batata Bhaji",
          descMr: "बेसनात घोळवलेली कुरकुरीत बटाटा भजी, तळलेली मिरची आणि चटणीसोबत.",
          descEn: "Crispy potato fritters in gram-flour batter, with fried chilli and chutney.",
          price: 45, veg: true, spice: 1 },
        { id: "vada-pav", mr: "वडापाव", en: "Vada Pav",
          descMr: "मुंबई-पुण्याचा लाडका वडापाव, चटणीसोबत.", descEn: "Maharashtra's favourite, with chutney.",
          price: 23, veg: true, spice: 1 },
        { id: "bun-maska", mr: "बन मस्का", en: "Bun Maska",
          descMr: "मऊ बन आणि भरपूर मस्का, चहासोबत परफेक्ट.", descEn: "Soft bun with generous butter, perfect with chai.",
          price: 50, veg: true },
        { id: "fries", mr: "फ्राईज", en: "French Fries",
          descMr: "सोनेरी, कुरकुरीत फ्राईज, सॉससोबत.", descEn: "Golden, crispy fries with sauce.",
          price: 80, veg: true }
      ]
    },
    {
      id: "drinks", mr: "पेये", en: "Beverages",
      items: [
        { id: "tea", mr: "चहा", en: "Tea", descMr: "कडक, गरमागरम चहा.", descEn: "Strong, hot chai.", price: 18, veg: true },
        { id: "coffee", mr: "कॉफी", en: "Coffee", descMr: "गरम फेसाळ कॉफी.", descEn: "Hot frothy coffee.", price: 20, veg: true },
        { id: "cold-coffee", mr: "कोल्ड कॉफी", en: "Cold Coffee", descMr: "थंडगार, क्रीमी कोल्ड कॉफी.", descEn: "Chilled, creamy cold coffee.", price: 60, veg: true },
        { id: "masala-taak", mr: "मसाला ताक", en: "Masala Taak", descMr: "मिसळीनंतरचा थंडावा, मसालेदार ताक.", descEn: "Spiced buttermilk, the perfect cool-down after misal.", price: 20, veg: true },
        { id: "solkadhi", mr: "सोलकढी", en: "Solkadhi", descMr: "कोकम आणि नारळाच्या दुधाची कोकणी सोलकढी.", descEn: "Konkani kokum and coconut-milk cooler.", price: 40, veg: true },
        { id: "mango-lassi", mr: "मँगो लस्सी", en: "Mango Lassi", descMr: "आंब्याची गोड, घट्ट लस्सी.", descEn: "Thick, sweet mango lassi.", price: 50, veg: true },
        { id: "cold-drink", mr: "कोल्ड्रिंक्स", en: "Cold Drinks", descMr: "थंड पेय. किंमत काउंटरवर विचारा.", descEn: "Soft drinks. Ask at the counter for price.", price: null, veg: true }
      ]
    },
    {
      id: "extra", mr: "अतिरिक्त", en: "Extras",
      items: [
        { id: "dahi-bowl", mr: "दही वाटी", en: "Dahi Bowl", descMr: "मिसळीसोबत थंड दही.", descEn: "Cool curd to go with misal.", price: 10, veg: true },
        { id: "pav-jodi", mr: "पावजोडी", en: "Pav Jodi (2 pav)", descMr: "दोन ताजे पाव.", descEn: "Two fresh pav.", price: 12, veg: true },
        { id: "farsan-plate", mr: "फरसाण प्लेट", en: "Farsan Plate", descMr: "कुरकुरीत फरसाणाची प्लेट.", descEn: "A plate of crunchy farsan.", price: 45, veg: true }
      ]
    }
  ],

  /* "Build your misal" uses these menu ids. Requests have no price and are confirmed at the counter. */
  builder: {
    styles: ["misal-pav", "vada-sample"],
    extraPavItem: "pav-jodi",
    addons: [
      { id: "farsan-plate", icon: "farsan" },
      { id: "dahi-bowl", icon: "dahi" },
      { id: "extra-tarri", icon: "tarri", request: true, mr: "जादा तर्री", en: "Extra tarri" },
      { id: "onion-lemon", icon: "onion", request: true, mr: "कांदा-लिंबू", en: "Onion and lemon" }
    ]
  }
};
