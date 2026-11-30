const CURRENCY = "$";

// باکس‌ها
const BOXES = [
  { size: 2, price: 12, name: "Duo Box",      desc: "A sweet little pair",   img: "images/boxes/box-2.webp" },
  { size: 4, price: 22, name: "Little Box",   desc: "Perfect for sharing",   img: "images/boxes/box-4.webp" },
  { size: 6, price: 32, name: "Everyday Box", desc: "Our most loved size",   img: "images/boxes/box-6.webp" },
  { size: 8, price: 41, name: "Party Box",    desc: "For gifting, or not",   img: "images/boxes/box-8.webp" },
];

// کوکی‌ها و دنیای رنگی هرکدوم
const COOKIES = [
  { id: "double-chocolate", name: "Double Chocolate Cookie",
    desc: "Rich cocoa dough loaded with dark chocolate chunks.",
    img: "images/cookies/double-chocolate.webp",
    theme: { bg1: "#5a3a2a", bg2: "#3B2414", accent: "#DAA095", text: "#F5EADC", float: "🍫" } },

  { id: "almond-butter", name: "Almond Butter Cookie",
    desc: "Soft, nutty and buttery with a toasted almond finish.",
    img: "images/cookies/almond-butter.webp",
    theme: { bg1: "#F5EADC", bg2: "#E7CCC5", accent: "#DAA095", text: "#402E2A", float: "🌰" } },

  { id: "lotus-biscoff", name: "Lotus Biscoff Cookie",
    desc: "Caramelised biscuit crumbs with a Biscoff spread centre.",
    img: "images/cookies/lotus-biscoff.webp",
    theme: { bg1: "#B9814F", bg2: "#8a5a34", accent: "#F4E1A7", text: "#FFF6E8", float: "🍪" } },

  { id: "white-choc-cranberry", name: "White Chocolate Cranberry Cookie",
    desc: "Creamy white chocolate with tart cranberry pieces.",
    img: "images/cookies/white-choc-cranberry.webp",
    theme: { bg1: "#FFD7DB", bg2: "#F5EADC", accent: "#E18498", text: "#402E2A", float: "🍒" } },

  { id: "cinnamon-sugar", name: "Cinnamon Sugar Cookie",
    desc: "Warm cinnamon swirled in a sugar-crusted cookie.",
    img: "images/cookies/cinnamon-sugar.webp",
    theme: { bg1: "#F4E1A7", bg2: "#DAA095", accent: "#8a4b2a", text: "#402E2A", float: "✨" } },

  { id: "red-velvet", name: "Red Velvet Cookie",
    desc: "Soft red velvet with a creamy, tangy cheesecake centre.",
    img: "images/cookies/red-velvet.webp",
    theme: { bg1: "#E18498", bg2: "#a8465a", accent: "#FFD7DB", text: "#FFF4F5", float: "❤️" } },

  { id: "classic-butter", name: "Classic Butter Cookie",
    desc: "Golden, buttery and simply perfect.",
    img: "images/cookies/classic-butter.webp",
    theme: { bg1: "#F4E1A7", bg2: "#F5EADC", accent: "#DAA095", text: "#402E2A", float: "🧈" } },

  { id: "seasonal", name: "Seasonal Cookie",
    desc: "A rotating special, ask what's baking this month.",
    img: "images/cookies/seasonal.webp",
    theme: { bg1: "#E7CCC5", bg2: "#FFD7DB", accent: "#E18498", text: "#402E2A", float: "🌸" } },
];
