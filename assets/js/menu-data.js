/**
 * Suruchi menu — single source of truth for menu items and prices.
 * ----------------------------------------------------------------
 * Prices are taken from the in-store menu board (dine-in prices, Dec 2026).
 *
 * To change a price:   edit the `price` number (₹, no symbol).
 * Unknown price:       set `price: null` → shows "विचारा / Ask" and can still be ordered.
 * Hide an item:        set `available: false`.
 * Add a photo:         put the image in assets/images/ and set `image`
 *                      to the file name WITHOUT the "-<width>.webp" part,
 *                      plus `imageWidths` for the sizes you exported.
 * Featured cards:      `featured: true` shows the item as a large photo card
 *                      (only works if it has an image).
 */
window.SURUCHI_MENU = {
  currency: "₹",
  categories: [
    {
      id: "misal",
      mr: "मिसळ स्पेशल",
      en: "Misal Special",
      items: [
        {
          id: "misal-pav",
          mr: "सुरुची स्पेशल मिसळ पाव",
          en: "Suruchi Special Misal Pav",
          descMr: "झणझणीत तर्री, कुरकुरीत फरसाण, कांदा, कोथिंबीर, लिंबू आणि ताजे पाव.",
          descEn: "Fiery tarri, crunchy farsan, onion, coriander, lemon and fresh pav.",
          price: 90,
          spicy: true,
          signature: true,
          featured: true,
          image: "misal-spread",
          imageWidths: [640, 1024]
        },
        {
          id: "vada-sample",
          mr: "वडा सॅम्पल",
          en: "Vada Sample",
          descMr: "गरमागरम बटाटा वडा, झणझणीत सॅम्पल आणि फरसाण.",
          descEn: "Hot batata vada drowned in spicy sample (tarri), topped with farsan.",
          price: 60,
          spicy: true,
          featured: true,
          image: "vada-sample",
          imageWidths: [243]
        }
      ]
    },
    {
      id: "nashta",
      mr: "नाश्ता",
      en: "Snacks",
      items: [
        {
          id: "batata-bhaji",
          mr: "बटाटा भजी",
          en: "Batata Bhaji",
          descMr: "बेसनात घोळवलेली कुरकुरीत बटाटा भजी, तळलेली मिरची आणि चटणीसोबत.",
          descEn: "Crispy potato fritters in gram-flour batter, with fried chilli and chutney.",
          price: 45,
          featured: true,
          image: "batata-bhaji",
          imageWidths: [400, 800]
        },
        {
          id: "vada-pav",
          mr: "वडापाव",
          en: "Vada Pav",
          descMr: "मुंबई-पुण्याचा लाडका वडापाव, चटणीसोबत.",
          descEn: "Maharashtra's favourite, with chutney.",
          price: 23
        },
        {
          id: "bun-maska",
          mr: "बन मस्का",
          en: "Bun Maska",
          descMr: "मऊ बन आणि भरपूर मस्का — चहासोबत परफेक्ट.",
          descEn: "Soft bun with generous butter — perfect with chai.",
          price: 50
        },
        {
          id: "fries",
          mr: "फ्राईज",
          en: "French Fries",
          descMr: "सोनेरी, कुरकुरीत फ्राईज, सॉससोबत.",
          descEn: "Golden, crispy fries with sauce.",
          price: 80,
          featured: true,
          image: "fries",
          imageWidths: [400, 574]
        }
      ]
    },
    {
      id: "drinks",
      mr: "पेये",
      en: "Beverages",
      items: [
        { id: "tea", mr: "चहा", en: "Tea", descMr: "कडक, गरमागरम चहा.", descEn: "Strong, hot chai.", price: 18 },
        { id: "coffee", mr: "कॉफी", en: "Coffee", descMr: "गरम फेसाळ कॉफी.", descEn: "Hot frothy coffee.", price: 20 },
        { id: "cold-coffee", mr: "कोल्ड कॉफी", en: "Cold Coffee", descMr: "थंडगार, क्रीमी कोल्ड कॉफी.", descEn: "Chilled, creamy cold coffee.", price: 60 },
        { id: "masala-taak", mr: "मसाला ताक", en: "Masala Taak", descMr: "मिसळीनंतरचा थंडावा — मसालेदार ताक.", descEn: "Spiced buttermilk — the perfect cool-down after misal.", price: 20 },
        { id: "solkadhi", mr: "सोलकढी", en: "Solkadhi", descMr: "कोकम आणि नारळाच्या दुधाची कोकणी सोलकढी.", descEn: "Konkani kokum and coconut-milk cooler.", price: 40 },
        { id: "mango-lassi", mr: "मँगो लस्सी", en: "Mango Lassi", descMr: "आंब्याची गोड, घट्ट लस्सी.", descEn: "Thick, sweet mango lassi.", price: 50 },
        { id: "cold-drink", mr: "कोल्ड्रिंक्स", en: "Cold Drinks", descMr: "थंड पेय — किंमत काउंटरवर विचारा.", descEn: "Soft drinks — ask at the counter for price.", price: null }
      ]
    },
    {
      id: "extra",
      mr: "अतिरिक्त",
      en: "Extras",
      items: [
        { id: "dahi-bowl", mr: "दही वाटी", en: "Dahi Bowl", descMr: "मिसळीसोबत थंड दही.", descEn: "Cool curd to go with misal.", price: 10 },
        { id: "pav-jodi", mr: "पावजोडी", en: "Pav Jodi (2 pav)", descMr: "दोन ताजे पाव.", descEn: "Two fresh pav.", price: 12 },
        { id: "farsan-plate", mr: "फरसाण प्लेट", en: "Farsan Plate", descMr: "कुरकुरीत फरसाणाची प्लेट.", descEn: "A plate of crunchy farsan.", price: 45 }
      ]
    }
  ]
};
