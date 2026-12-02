
const demoProducts = [
  // 1–10: Biscuits and cookies
  { id: 1, name: "Parle-G", brand: "Parle", category: "Biscuits", searchTerms: ["parle g", "parleg"] },
  { id: 2, name: "Oreo Original", brand: "Oreo", category: "Biscuits", searchTerms: ["oreo"] },
  { id: 3, name: "Good Day Butter", brand: "Britannia", category: "Biscuits", searchTerms: ["good day", "butter good day"] },
  { id: 4, name: "Hide & Seek", brand: "Parle", category: "Biscuits", searchTerms: ["hide seek", "hide and seek"] },
  { id: 5, name: "Bourbon", brand: "Britannia", category: "Biscuits", searchTerms: ["bourbon"] },
  { id: 6, name: "Dark Fantasy Choco Fills", brand: "Sunfeast", category: "Biscuits", searchTerms: ["dark fantasy", "choco fills"] },
  { id: 7, name: "Marie Light", brand: "Britannia", category: "Biscuits", searchTerms: ["marie light"] },
  { id: 8, name: "NutriChoice Digestive", brand: "Britannia", category: "Biscuits", searchTerms: ["nutrichoice", "digestive"] },
  { id: 9, name: "Milk Bikis", brand: "Britannia", category: "Biscuits", searchTerms: ["milk bikis"] },
  { id: 10, name: "Unibic Choco Chip", brand: "Unibic", category: "Biscuits", searchTerms: ["unibic", "choco chip"] },

  // 11–20: Chips and snacks
  { id: 11, name: "Lay's Classic Salted", brand: "Lay's", category: "Snacks", searchTerms: ["lays classic", "classic salted"] },
  { id: 12, name: "Lay's Magic Masala", brand: "Lay's", category: "Snacks", searchTerms: ["lays magic masala", "magic masala"] },
  { id: 13, name: "Kurkure Masala Munch", brand: "Kurkure", category: "Snacks", searchTerms: ["kurkure", "masala munch"] },
  { id: 14, name: "Bingo Mad Angles", brand: "Bingo", category: "Snacks", searchTerms: ["mad angles"] },
  { id: 15, name: "Bingo Tedhe Medhe", brand: "Bingo", category: "Snacks", searchTerms: ["tedhe medhe"] },
  { id: 16, name: "Uncle Chipps Spicy Treat", brand: "Uncle Chipps", category: "Snacks", searchTerms: ["uncle chipps", "spicy treat"] },
  { id: 17, name: "Haldiram Aloo Bhujia", brand: "Haldiram's", category: "Snacks", searchTerms: ["aloo bhujia"] },
  { id: 18, name: "Haldiram Bhujia Sev", brand: "Haldiram's", category: "Snacks", searchTerms: ["bhujia sev"] },
  { id: 19, name: "Too Yumm Karare", brand: "Too Yumm", category: "Snacks", searchTerms: ["too yumm", "karare"] },
  { id: 20, name: "Pringles Original", brand: "Pringles", category: "Snacks", searchTerms: ["pringles", "pringles original"] },

  // 21–30: Chocolates
  { id: 21, name: "Dairy Milk", brand: "Cadbury", category: "Chocolates", searchTerms: ["dairy milk", "cadbury"] },
  { id: 22, name: "KitKat", brand: "Nestle", category: "Chocolates", searchTerms: ["kitkat", "kit kat"] },
  { id: 23, name: "5 Star", brand: "Cadbury", category: "Chocolates", searchTerms: ["5 star", "five star"] },
  { id: 24, name: "Munch", brand: "Nestle", category: "Chocolates", searchTerms: ["munch"] },
  { id: 25, name: "Perk", brand: "Cadbury", category: "Chocolates", searchTerms: ["perk"] },
  { id: 26, name: "Gems", brand: "Cadbury", category: "Chocolates", searchTerms: ["gems"] },
  { id: 27, name: "Milkybar", brand: "Nestle", category: "Chocolates", searchTerms: ["milkybar"] },
  { id: 28, name: "Snickers", brand: "Mars", category: "Chocolates", searchTerms: ["snickers"] },
  { id: 29, name: "Ferrero Rocher", brand: "Ferrero", category: "Chocolates", searchTerms: ["ferrero", "rocher"] },
  { id: 30, name: "Lotte Choco Pie", brand: "Lotte", category: "Chocolates", searchTerms: ["lotte", "choco pie"] },

  // 31–40: Instant foods
  { id: 31, name: "Maggi Masala Noodles", brand: "Maggi", category: "Instant Foods", searchTerms: ["maggi", "maggi masala"] },
  { id: 32, name: "Maggi Atta Noodles", brand: "Maggi", category: "Instant Foods", searchTerms: ["maggi atta"] },
  { id: 33, name: "Maggi Cup Noodles", brand: "Maggi", category: "Instant Foods", searchTerms: ["maggi cup"] },
  { id: 34, name: "Sunfeast Yippee Magic Masala", brand: "Sunfeast", category: "Instant Foods", searchTerms: ["yippee", "magic masala noodles"] },
  { id: 35, name: "Top Ramen Curry", brand: "Top Ramen", category: "Instant Foods", searchTerms: ["top ramen", "curry noodles"] },
  { id: 36, name: "Knorr Soupy Noodles", brand: "Knorr", category: "Instant Foods", searchTerms: ["knorr", "soupy noodles"] },
  { id: 37, name: "Wai Wai Noodles", brand: "Wai Wai", category: "Instant Foods", searchTerms: ["wai wai"] },
  { id: 38, name: "MTR 3 Minute Poha", brand: "MTR", category: "Instant Foods", searchTerms: ["mtr poha", "3 minute poha"] },
  { id: 39, name: "MTR Upma", brand: "MTR", category: "Instant Foods", searchTerms: ["mtr upma"] },
  { id: 40, name: "Sunfeast Yippee Tricolor", brand: "Sunfeast", category: "Instant Foods", searchTerms: ["yippee tricolor", "tricolor noodles"] },

  // 41–50: Beverages
  { id: 41, name: "Coca-Cola", brand: "Coca-Cola", category: "Beverages", searchTerms: ["coca cola", "coke"] },
  { id: 42, name: "Pepsi", brand: "Pepsi", category: "Beverages", searchTerms: ["pepsi"] },
  { id: 43, name: "Sprite", brand: "Sprite", category: "Beverages", searchTerms: ["sprite"] },
  { id: 44, name: "Thums Up", brand: "Thums Up", category: "Beverages", searchTerms: ["thums up", "thumbs up"] },
  { id: 45, name: "Fanta", brand: "Fanta", category: "Beverages", searchTerms: ["fanta"] },
  { id: 46, name: "Limca", brand: "Limca", category: "Beverages", searchTerms: ["limca"] },
  { id: 47, name: "Maaza", brand: "Maaza", category: "Beverages", searchTerms: ["maaza"] },
  { id: 48, name: "Frooti", brand: "Frooti", category: "Beverages", searchTerms: ["frooti"] },
  { id: 49, name: "Slice", brand: "Slice", category: "Beverages", searchTerms: ["slice mango"] },
  { id: 50, name: "Appy Fizz", brand: "Appy", category: "Beverages", searchTerms: ["appy fizz", "appy"] },
];

export default demoProducts;
