/**
 * ============================================================================
 * SHREE GANESHA MISTHAN BHANDAR — MENU & BUSINESS CONFIGURATION DATA
 * ============================================================================
 *
 * HOW TO EDIT THIS FILE (For Beginners):
 * 1. To update the WhatsApp number: Change `whatsappNumber` below (country code
 *    + number, no "+" or spaces, e.g., "9779812345678").
 * 2. To change a price: Find the product name, update the number next to
 *    `price:`, and save the file.
 * 3. To hide or show an item: Change `published: true` to `published: false`
 *    (or vice versa).
 * 4. Do not remove commas or curly braces `{ }` around each item.
 */

const BUSINESS_CONFIG = {
    name: "Shree Ganesha Misthan Bhandar",
    nameDevanagari: "श्री गणेश मिष्ठान्न भण्डार",
    tagline: "A Taste of Tradition, A Touch of Sweetness.",
    address: "Bhumahi, 12 Chok, Nawalparasi, Lumbini Province, Nepal",
    hours: "Every Day, 7:00 AM – 9:00 PM",
    currency: "NPR",
    currencySymbol: "Rs.",
    /**
     * SHOP PHONE & WHATSAPP NUMBER:
     * Format for wa.me links: country code + 10-digit number, digits only.
     */
    whatsappNumber: "9779742346240",
    whatsappDisplayPlaceholder: "+977 9742346240",
    isWhatsappPlaceholder: false,
    phoneDisplayPlaceholder: "+977 9742346240",
    phoneHref: "tel:+9779742346240",
    emailPlaceholder: "contact@shreeganeshamisthan.example",
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Bhumahi+12+Chok+Nawalparasi+Lumbini+Province+Nepal",
    pickupNotice: "In-store pickup only at Bhumahi, 12 Chok, Nawalparasi. No online payment or home delivery — pay directly when collecting your fresh order."
};

const MENU_CATEGORIES = [
    { id: "all", label: "All Items", labelHi: "सबै परिकार" },
    { id: "dairy", label: "Dairy Products", labelHi: "दुग्धजन्य पदार्थ" },
    { id: "sweets", label: "Indian Sweets", labelHi: "मिठाई" },
    { id: "snacks", label: "Snacks & Namkeen", labelHi: "खाजा र नमकीन" }
];

/**
 * Complete Menu Catalog (All prices in Nepalese Rupees - NPR)
 * Pricing units supported: "kg", "litre", "plate", "piece"
 */
const MENU_ITEMS = [
    // =========================================================================
    // DAIRY PRODUCTS (दुग्धजन्य पदार्थ)
    // =========================================================================
    {
        id: "milk",
        name: "Milk",
        nameHi: "ताजा दूध",
        category: "dairy",
        description: "Fresh, pure farm milk prepared daily for households and tea.",
        image: "images/menu/milk.jpg",
        hasRealPhoto: true,
        featured: false,
        published: true,
        prices: [
            { unit: "litre", label: "Per Litre", shortLabel: "/litre", price: 100 }
        ]
    },
    {
        id: "curd",
        name: "Curd",
        nameHi: "ताजा दही",
        category: "dairy",
        description: "Thick, creamy traditional curd available both by weight and single serving plate.",
        image: "images/menu/curd.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 300 },
            { unit: "plate", label: "Per Plate", shortLabel: "/plate", price: 50 }
        ]
    },
    {
        id: "paneer",
        name: "Paneer",
        nameHi: "ताजा पनीर",
        category: "dairy",
        description: "Soft, fresh homemade cottage cheese ideal for curries and family meals.",
        image: "images/menu/paneer.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 800 }
        ]
    },

    // =========================================================================
    // SWEETS AND SNACKS (मिठाई र खाजा)
    // =========================================================================
    {
        id: "jalebi",
        name: "Jalebi",
        nameHi: "जलेबी",
        category: "sweets",
        description: "Crisp golden spirals soaked in warm saffron-infused sugar syrup.",
        image: "images/menu/jalebi.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 400 },
            { unit: "piece", label: "Per Piece", shortLabel: "/piece", price: 25 }
        ]
    },
    {
        id: "gujiya-entry-1",
        name: "Gujiya",
        nameHi: "गुजिया (पहिलो सूची)",
        category: "sweets",
        description: "Traditional crescent-shaped pastry filled with sweet khoya and dry fruits. First supplied menu entry.",
        image: "images/menu/gujiya.jpg",
        hasRealPhoto: true,
        featured: false,
        published: true,
        verificationStatus: "verify_duplicate",
        verificationBadge: "Entry #1 — Verify Duplicate",
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 500 },
            { unit: "plate", label: "Per Plate", shortLabel: "/plate", price: 50 }
        ]
    },
    {
        id: "mix-namkeen",
        name: "Mix Namkeen",
        nameHi: "मिक्स नमकीन",
        category: "snacks",
        description: "Crunchy savory blend of sev, peanuts, lentils, and traditional spices.",
        image: "images/menu/mix-namkeen.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 500 }
        ]
    },
    {
        id: "bojhari",
        name: "Bojhari",
        nameHi: "बोझरी",
        category: "snacks",
        description: "Traditional crispy savory snack prepared fresh with spiced gram flour.",
        image: "images/menu/bojhari.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 500 }
        ]
    },
    {
        id: "dal-mot",
        name: "Dal Mot",
        nameHi: "दालमोठ",
        category: "snacks",
        description: "Classic spiced fried lentil and sev namkeen snack for tea-time.",
        image: "images/menu/dal-mot.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 500 }
        ]
    },
    {
        id: "maida-namkeen",
        name: "Maida Namkeen",
        nameHi: "मैदा नमकीन",
        category: "snacks",
        description: "Crisp golden diamond-cut savory bites seasoned with ajwain and salt.",
        image: "images/menu/maida-namkeen.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 500 }
        ]
    },
    {
        id: "sadha-laddu",
        name: "Sadha Laddu",
        nameHi: "सादा लड्डु",
        category: "sweets",
        description: "Classic traditional boondi laddu crafted for festivals, offerings, and celebrations.",
        image: "images/menu/sadha-laddu.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 600 },
            { unit: "piece", label: "Per Piece", shortLabel: "/piece", price: 35 }
        ]
    },
    {
        id: "gujiya-entry-2",
        name: "Gujiya",
        nameHi: "गुजिया (दोस्रो सूची)",
        category: "sweets",
        description: "Second supplied Gujiya entry with per-kg and per-piece pricing. Kept separate pending owner verification.",
        image: "images/menu/gujiya.jpg",
        hasRealPhoto: true,
        featured: false,
        published: true,
        verificationStatus: "verify_duplicate",
        verificationBadge: "Entry #2 — Verify Duplicate Before Publishing",
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 800 },
            { unit: "piece", label: "Per Piece", shortLabel: "/piece", price: 40 }
        ]
    },
    {
        id: "balushahi",
        name: "Balushahi",
        nameHi: "बालुशाही",
        category: "sweets",
        description: "Flaky, melt-in-the-mouth glazed sweet pastry lightly soaked in sugar syrup.",
        image: "images/menu/balushahi.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 800 },
            { unit: "plate", label: "Per Plate", shortLabel: "/plate", price: 40 }
        ]
    },
    {
        id: "chandra-kala",
        name: "Chandra Kala",
        nameHi: "चन्द्रकला",
        category: "sweets",
        description: "Round golden stuffed sweet filled with rich khoya, cardamom, and nuts.",
        image: "images/menu/chandra-kala.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 800 }
        ]
    },
    {
        id: "khajur",
        name: "Khajur",
        nameHi: "खजूर",
        category: "sweets",
        description: "Traditional crispy sweet bites with rich caramelized flavor.",
        image: "images/menu/khajur.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 800 }
        ]
    },
    {
        id: "besan-laddu",
        name: "Besan Laddu",
        nameHi: "बेसन लड्डु",
        category: "sweets",
        description: "Slow-roasted gram flour laddus enriched with aromatic ghee and nuts.",
        image: "images/menu/besan-laddu.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "motichoor-laddu",
        name: "Motichoor Laddu",
        nameHi: "मोतीचूर लड्डु",
        category: "sweets",
        description: "Fine golden boondi pearls gently bound with cardamom and melon seeds — Lord Ganesha's favorite.",
        image: "images/menu/motichoor-laddu.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "mix-mithai",
        name: "Mix Mithai",
        nameHi: "मिक्स मिठाई",
        category: "sweets",
        description: "Assorted festive box featuring our popular traditional Indian sweets.",
        image: "images/menu/mix-mithai.jpg",
        hasRealPhoto: true,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "kala-jamun",
        name: "Kala Jamun",
        nameHi: "काला जामुन",
        category: "sweets",
        description: "Rich dark-caramelized khoya jamuns with a soft syrup-soaked center.",
        image: "images/menu/kala-jamun.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "gulab-jamun",
        name: "Gulab Jamun",
        nameHi: "गुलाब जामुन",
        category: "sweets",
        description: "Soft, warm golden milk-solid dumplings steeped in cardamom rose syrup.",
        image: "images/menu/gulab-jamun.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "kheer-mohan",
        name: "Kheer Mohan",
        nameHi: "खीर मोहन",
        category: "sweets",
        description: "Juicy golden-brown chhena sweet delicately simmered in light sugar syrup.",
        image: "images/menu/kheer-mohan.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "cham-cham",
        name: "Cham Cham",
        nameHi: "चमचम",
        category: "sweets",
        description: "Tender oval chhena sweets finished with coconut and pistachio garnish.",
        image: "images/menu/cham-cham.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "soter-mukut",
        name: "Soter Mukut",
        nameHi: "सोतर मुकुट (नाम प्रमाणीकरण बाँकी)",
        category: "sweets",
        description: "Unverified item name from original menu list. Kept unpublished until owner confirms exact spelling.",
        image: "images/menu/mix-mithai.jpg",
        hasRealPhoto: true,
        featured: false,
        /**
         * KEPT UNPUBLISHED UNTIL CONFIRMED:
         * Once the owner confirms the exact product name, change `published: false`
         * to `published: true` below.
         */
        published: false,
        verificationStatus: "pending_name_confirmation",
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 900 }
        ]
    },
    {
        id: "khoya-barfi",
        name: "Khoya Barfi",
        nameHi: "खोया बर्फी",
        category: "sweets",
        description: "Velvety milk-fudge barfi made from slow-simmered fresh khoya and cardamom.",
        image: "images/menu/khoya-barfi.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "khoya",
        name: "Khoya",
        nameHi: "शुद्ध खोया",
        category: "sweets",
        description: "Pure, fresh slow-reduced milk solids (mawa) for festive sweets and home cooking.",
        image: "images/menu/khoya.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "peda",
        name: "Peda",
        nameHi: "पेडा",
        category: "sweets",
        description: "Classic soft round milk peda flavored with fragrant green cardamom.",
        image: "images/menu/peda.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "milk-cake",
        name: "Milk Cake",
        nameHi: "मिल्क केक",
        category: "sweets",
        description: "Rich caramelized grainy milk cake with an authentic slow-cooked flavor.",
        image: "images/menu/milk-cake.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "chocolate-barfi",
        name: "Chocolate Barfi",
        nameHi: "चकलेट बर्फी",
        category: "sweets",
        description: "Dual-layered creamy khoya barfi blended with rich cocoa.",
        image: "images/menu/chocolate-barfi.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "chocolate-lensa",
        name: "Chocolate Lensa",
        nameHi: "चकलेट लेन्सा",
        category: "sweets",
        description: "Rich chocolate-infused traditional mithai specialty.",
        image: "images/menu/chocolate-lensa.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "imarti",
        name: "Imarti",
        nameHi: "इमरती",
        category: "sweets",
        description: "Intricate flower-shaped crispy urad dal sweet soaked in saffron syrup.",
        image: "images/menu/imarti.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "sugar-free",
        name: "Sugar Free",
        nameHi: "सुगर फ्री मिठाई",
        category: "sweets",
        description: "Mindfully crafted sweet option made without added refined sugar.",
        image: "images/menu/sugar-free.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "kesar-peda",
        name: "Kesar Peda",
        nameHi: "केसर पेडा",
        category: "sweets",
        description: "Golden saffron-infused milk peda garnished with pistachio slivers.",
        image: "images/menu/kesar-peda.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1000 }
        ]
    },
    {
        id: "kalakand",
        name: "Kalakand",
        nameHi: "कलाकन्द",
        category: "sweets",
        description: "Moist, delicately grainy milk sweet topped with crushed pistachios.",
        image: "images/menu/kalakand.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1200 }
        ]
    },
    {
        id: "khoya-cake",
        name: "Khoya Cake",
        nameHi: "खोया केक",
        category: "sweets",
        description: "Dense, rich traditional khoya dessert cake with subtle caramelized notes.",
        image: "images/menu/khoya-cake.svg",
        hasRealPhoto: false,
        featured: false,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 1200 }
        ]
    },
    {
        id: "kaju-barfi",
        name: "Kaju Barfi",
        nameHi: "काजु बर्फी",
        category: "sweets",
        description: "Royal diamond-cut cashew fudge finished with delicate edible silver leaf.",
        image: "images/menu/kaju-barfi.jpg",
        hasRealPhoto: true,
        featured: true,
        published: true,
        prices: [
            { unit: "kg", label: "Per Kg", shortLabel: "/kg", price: 2000 }
        ]
    }
];
