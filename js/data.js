// TOHFA.com - Gift Catalog, Festival Dates, and Sample Diary Data
// Kept as plain global variables so the site works directly via file:// without modules or fetch().

// Budget range options shown in the Gift Ideas dropdown
const BUDGET_RANGES = [
  { id: "100-300", label: "₹100 – ₹300", min: 100, max: 300 },
  { id: "200-500", label: "₹200 – ₹500", min: 200, max: 500 },
  { id: "500-1000", label: "₹500 – ₹1000", min: 500, max: 1000 },
  { id: "1000-2500", label: "₹1000 – ₹2500", min: 1000, max: 2500 }
];

// Product catalog (at least 6 gifts inside every budget range)
const GIFTS_DATA = [
  // --- ₹100 – ₹300 ---
  {
    id: 1,
    name: "Keychain & Pen Set",
    price: 199,
    image: "assets/images/keychain-pen-set.jpg",
    description: "A sleek everyday combo for keys and quick notes.",
    genders: ["Male", "Unisex"],
    occasions: ["Birthday", "Festival", "Anniversary"],
    relationships: ["Friend", "Brother", "Father", "Colleague"],
    reason: "Practical daily accessory that fits neatly in a starter budget."
  },
  {
    id: 2,
    name: "Handcrafted Diya Set",
    price: 220,
    image: "assets/images/handcrafted-diya-set.jpg",
    description: "Traditional painted clay diyas to brighten festive homes.",
    genders: ["Female", "Male", "Unisex"],
    occasions: ["Diwali", "Festival"],
    relationships: ["Mother", "Father", "Sister", "Friend", "Colleague"],
    reason: "Traditional festive decor that brings warmth to Diwali celebrations."
  },
  {
    id: 3,
    name: "Artisan Chocolate Box",
    price: 249,
    image: "assets/images/artisan-chocolate-box.jpg",
    description: "Assorted rich chocolates wrapped for sweet celebrations.",
    genders: ["Female", "Unisex"],
    occasions: ["Diwali", "Eid", "Holi", "Anniversary", "Festival"],
    relationships: ["Sister", "Mother", "Partner", "Colleague", "Brother"],
    reason: "Universally loved sweet treat suitable for festive and joyful occasions."
  },
  {
    id: 4,
    name: "Herbal Gulal Gift Pack",
    price: 250,
    image: "assets/images/herbal-gulal-gift-pack.jpg",
    description: "Skin-friendly organic colours for joyful Holi celebrations.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Holi", "Festival"],
    relationships: ["Friend", "Brother", "Sister", "Colleague", "Partner"],
    reason: "Safe, natural colours made specially for vibrant Holi festivities."
  },
  {
    id: 5,
    name: "Pocket Perfume Mist",
    price: 279,
    image: "assets/images/pocket-perfume-mist.jpg",
    description: "A refreshing travel-size fragrance for daily wear.",
    genders: ["Female", "Unisex"],
    occasions: ["Eid", "Festival", "Anniversary"],
    relationships: ["Sister", "Partner", "Brother"],
    reason: "Compact and thoughtful fragrance gift easy to carry anywhere."
  },
  {
    id: 6,
    name: "Motivational Desk Frame",
    price: 280,
    image: "assets/images/motivational-desk-frame.jpg",
    description: "A clean tabletop photo frame to keep happy memories close.",
    genders: ["Female", "Unisex"],
    occasions: ["Anniversary", "Festival"],
    relationships: ["Colleague", "Sister", "Brother", "Mother"],
    reason: "Adds a warm personal memory to a study desk or bedside table."
  },
  {
    id: 7,
    name: "Personalized Mug",
    price: 299,
    image: "assets/images/personalized-mug.jpg",
    description: "A simple and useful gift with a personal touch.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Anniversary", "Diwali", "Festival"],
    relationships: ["Friend", "Colleague", "Brother", "Sister", "Father", "Mother"],
    reason: "Classic, affordable daily-use mug that feels personal and cheerful."
  },

  // --- ₹200 – ₹500 ---
  {
    id: 8,
    name: "Notebook Set",
    price: 349,
    image: "assets/images/notebook-set.jpg",
    description: "Perfect for daily notes and planning.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Festival", "Diwali"],
    relationships: ["Friend", "Sister", "Brother", "Colleague", "Father"],
    reason: "Clean stationery set ideal for students, planners, and office notes."
  },
  {
    id: 9,
    name: "Cotton Printed Scarf",
    price: 380,
    image: "assets/images/cotton-printed-scarf.jpg",
    description: "Soft breathable scarf with subtle festive patterns.",
    genders: ["Female", "Unisex"],
    occasions: ["Birthday", "Eid", "Diwali", "Holi", "Festival"],
    relationships: ["Mother", "Sister", "Partner", "Friend"],
    reason: "Light, stylish wardrobe accessory suitable for festive and casual wear."
  },
  {
    id: 10,
    name: "Indoor Desk Succulent",
    price: 399,
    image: "assets/images/indoor-desk-succulent.jpg",
    description: "Low-maintenance green plant in a modern ceramic pot.",
    genders: ["Female", "Unisex"],
    occasions: ["Diwali", "Festival", "Anniversary"],
    relationships: ["Mother", "Colleague", "Sister", "Father"],
    reason: "Brings fresh greenery indoors and needs very little watering."
  },
  {
    id: 11,
    name: "Insulated Coffee Tumbler",
    price: 449,
    image: "assets/images/insulated-coffee-tumbler.jpg",
    description: "Keeps tea or coffee warm during busy mornings.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Festival", "Anniversary"],
    relationships: ["Father", "Colleague", "Brother"],
    reason: "Spill-resistant travel tumbler built for college or office commutes."
  },
  {
    id: 12,
    name: "Scented Candle",
    price: 450,
    image: "assets/images/scented-candle.jpg",
    description: "Soothing lavender aroma candle in a reusable glass jar.",
    genders: ["Female", "Unisex"],
    occasions: ["Diwali", "Eid", "Anniversary", "Birthday", "Festival"],
    relationships: ["Sister", "Mother", "Partner", "Friend"],
    reason: "Creates a relaxing ambience and makes a lovely festive keepsake."
  },
  {
    id: 13,
    name: "Attar & Dates Box",
    price: 479,
    image: "assets/images/attar-dates-box.jpg",
    description: "Festive gift pack with premium dates and floral attar.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Eid", "Festival", "Diwali"],
    relationships: ["Father", "Mother", "Friend", "Brother", "Sister"],
    reason: "Traditional Eid and festive pairing that feels warm and respectful."
  },
  {
    id: 14,
    name: "Bluetooth Earbuds",
    price: 499,
    image: "assets/images/bluetooth-earbuds.jpg",
    description: "A trendy and useful gift for music lovers.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Festival", "Holi"],
    relationships: ["Friend", "Brother", "Sister", "Partner"],
    reason: "Popular wireless audio gadget packed with value under ₹500."
  },

  // --- ₹500 – ₹1000 ---
  {
    id: 15,
    name: "Smart Watch",
    price: 599,
    image: "assets/images/smart-watch.jpg",
    description: "A new and useful gift choice.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Anniversary", "Festival", "Eid"],
    relationships: ["Friend", "Brother", "Sister", "Partner", "Father"],
    reason: "Tracks steps, time, and notifications for an active daily routine."
  },
  {
    id: 16,
    name: "Ceramic Tea Cup Set",
    price: 649,
    image: "assets/images/ceramic-tea-cup-set.jpg",
    description: "Elegant set of four glazed mugs for family tea time.",
    genders: ["Female", "Unisex"],
    occasions: ["Anniversary", "Diwali", "Wedding", "Birthday"],
    relationships: ["Mother", "Sister", "Partner", "Friend"],
    reason: "Thoughtful home gift ideal for hosting guests and family evenings."
  },
  {
    id: 17,
    name: "Stylish Backpack",
    price: 699,
    image: "assets/images/stylish-backpack.jpg",
    description: "Perfect for daily use and travel.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Festival", "Holi"],
    relationships: ["Friend", "Brother", "Sister", "Colleague"],
    reason: "Durable lightweight backpack great for college, work, or short trips."
  },
  {
    id: 18,
    name: "Wireless Headphones",
    price: 799,
    image: "assets/images/wireless-headphones.jpg",
    description: "A great choice for music lovers.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Diwali", "Festival"],
    relationships: ["Friend", "Brother", "Sister", "Partner"],
    reason: "Cushioned over-ear comfort for music, study sessions, and calls."
  },
  {
    id: 19,
    name: "Wallet",
    price: 799,
    image: "assets/images/wallet.jpg",
    description: "Slim stitched leatherette wallet with multiple card slots.",
    genders: ["Male"],
    occasions: ["Birthday", "Anniversary", "Diwali", "Eid"],
    relationships: ["Father", "Brother", "Friend", "Partner"],
    reason: "Timeless everyday essential crafted for neat pocket organization."
  },
  {
    id: 20,
    name: "Festive Dry Fruit Hamper",
    price: 850,
    image: "assets/images/festive-dry-fruit-hamper.jpg",
    description: "Curated box of roasted almonds, cashews, and pistachios.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Diwali", "Eid", "Holi", "Wedding", "Festival"],
    relationships: ["Father", "Mother", "Colleague", "Friend", "Sister"],
    reason: "Healthy and traditional celebratory hamper loved across all ages."
  },
  {
    id: 21,
    name: "Minimalist Desk Lamp",
    price: 899,
    image: "assets/images/minimalist-desk-lamp.jpg",
    description: "Warm LED study lamp with flexible neck.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Festival", "Diwali"],
    relationships: ["Friend", "Brother", "Sister", "Colleague"],
    reason: "Gentle eye-care lighting for late-evening reading and desk work."
  },

  // --- ₹1000 – ₹2500 ---
  {
    id: 22,
    name: "Aromatherapy Diffuser Set",
    price: 1199,
    image: "assets/images/aromatherapy-diffuser-set.jpg",
    description: "Ultrasonic mist diffuser with essential oils for relaxation.",
    genders: ["Female", "Unisex"],
    occasions: ["Anniversary", "Diwali", "Birthday", "Wedding"],
    relationships: ["Mother", "Partner", "Sister", "Friend"],
    reason: "Turns any room into a calm, pleasant space after a long day."
  },
  {
    id: 23,
    name: "Luxury Perfume Gift Set",
    price: 1299,
    image: "assets/images/luxury-perfume-gift-set.jpg",
    description: "Long-lasting signature scent in an elegant gift box.",
    genders: ["Female", "Male", "Unisex"],
    occasions: ["Anniversary", "Eid", "Birthday", "Wedding"],
    relationships: ["Partner", "Mother", "Father", "Sister", "Friend"],
    reason: "Memorable, premium fragrance gift suited for milestone occasions."
  },
  {
    id: 24,
    name: "Brass Festive Pooja Thali",
    price: 1399,
    image: "assets/images/brass-festive-pooja-thali.jpg",
    description: "Traditional engraved brass thali set for festive rituals.",
    genders: ["Female", "Male", "Unisex"],
    occasions: ["Diwali", "Wedding", "Festival"],
    relationships: ["Mother", "Father", "Sister", "Partner"],
    reason: "Auspicious keepsake crafted for Diwali prayers and new beginnings."
  },
  {
    id: 25,
    name: "Portable Bluetooth Speaker",
    price: 1499,
    image: "assets/images/portable-bluetooth-speaker.jpg",
    description: "Compact wireless speaker with rich bass for gatherings.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Holi", "Festival", "Anniversary"],
    relationships: ["Friend", "Brother", "Partner", "Sister"],
    reason: "Brings clear, lively sound to house parties, picnics, and Holi fun."
  },
  {
    id: 26,
    name: "Handbag Tote",
    price: 1599,
    image: "assets/images/handbag-tote.jpg",
    description: "Spacious everyday tote bag with clean gold-tone hardware.",
    genders: ["Female"],
    occasions: ["Birthday", "Anniversary", "Diwali", "Eid", "Wedding"],
    relationships: ["Mother", "Sister", "Partner", "Friend"],
    reason: "Stylish and roomy bag built for work, shopping, and outings."
  },
  {
    id: 27,
    name: "Analog Wristwatch",
    price: 1799,
    image: "assets/images/analog-wristwatch.jpg",
    description: "Classic minimalist dial watch for formal and casual wear.",
    genders: ["Male", "Female"],
    occasions: ["Birthday", "Anniversary", "Wedding", "Eid"],
    relationships: ["Father", "Partner", "Brother", "Mother"],
    reason: "Elegant timepiece that marks special occasions with lasting value."
  },
  {
    id: 28,
    name: "Gourmet Coffee Hamper",
    price: 1999,
    image: "assets/images/gourmet-coffee-hamper.jpg",
    description: "Artisan roast coffee jars with a stainless steel French press.",
    genders: ["Male", "Female", "Unisex"],
    occasions: ["Birthday", "Anniversary", "Diwali", "Wedding"],
    relationships: ["Father", "Friend", "Colleague", "Partner"],
    reason: "Elevated gift box for anyone who enjoys freshly brewed coffee."
  }
];

// Upcoming festivals with verified dates (YYYY-MM-DD).
// Days left are calculated dynamically from today's date in js/common.js.
const FESTIVALS_DATA = [
  {
    id: "christmas",
    name: "Christmas",
    date: "2026-12-25",
    icon: "🎄",
    occasionTag: "Festival",
    tip: "Great time for cozy mugs, chocolates, candles, and Secret Santa gifts.",
    showOnHome: false
  },
  {
    id: "new-year",
    name: "New Year's Day",
    date: "2027-01-01",
    icon: "🎉",
    occasionTag: "Festival",
    tip: "Planners, notebook sets, and desk plants make fresh New Year gifts.",
    showOnHome: false
  },
  {
    id: "sankranti",
    name: "Makar Sankranti",
    date: "2027-01-15",
    icon: "🪁",
    occasionTag: "Festival",
    tip: "Share festive sweets, dry fruit hampers, and warm family gifts.",
    showOnHome: false
  },
  {
    id: "valentines",
    name: "Valentine's Day",
    date: "2027-02-14",
    icon: "💝",
    occasionTag: "Anniversary",
    tip: "Perfumes, personalized frames, chocolates, and watches are top picks.",
    showOnHome: false
  },
  {
    id: "eid",
    name: "Eid-ul-Fitr",
    date: "2027-03-10",
    icon: "🌙",
    occasionTag: "Eid",
    tip: "Attar & dates boxes, scarves, perfumes, and dry fruits are classic choices.",
    showOnHome: true
  },
  {
    id: "holi",
    name: "Holi",
    date: "2027-03-23",
    icon: "🎨",
    occasionTag: "Holi",
    tip: "Herbal gulal packs, sweets, and portable speakers brighten Holi parties.",
    showOnHome: true
  },
  {
    id: "rakhi",
    name: "Raksha Bandhan",
    date: "2027-08-17",
    icon: "🧵",
    occasionTag: "Festival",
    tip: "Earbuds, watches, handbags, and scented candles delight siblings.",
    showOnHome: false
  },
  {
    id: "diwali",
    name: "Diwali",
    date: "2027-10-29",
    icon: "🪔",
    occasionTag: "Diwali",
    tip: "Diyas, pooja thalis, dry fruit hampers, and scented candles shine bright.",
    showOnHome: true
  }
];

// Initial 3 sample entries for the Gift Diary (matches the PDF mockup)
const INITIAL_DIARY_ENTRIES = [
  {
    id: "sample-1",
    date: "2026-08-10",
    person: "Friend",
    occasion: "Birthday",
    gift: "Personalized Mug",
    price: 299,
    status: "Given"
  },
  {
    id: "sample-2",
    date: "2026-10-15",
    person: "Sister",
    occasion: "Diwali",
    gift: "Scented Candle",
    price: 450,
    status: "Given"
  },
  {
    id: "sample-3",
    date: "2026-03-05",
    person: "Father",
    occasion: "Birthday",
    gift: "Wallet",
    price: 799,
    status: "Given"
  }
];
