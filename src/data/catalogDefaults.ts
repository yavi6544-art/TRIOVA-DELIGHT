/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product } from "../types";

export const CATEGORIES: Category[] = [
  {
    id: "stationery",
    nameHi: "स्टेशनरी",
    nameEn: "Stationery",
    iconName: "PenTool",
    colorTheme: "bg-blue-50 text-blue-700 border-blue-150 hover:bg-blue-100",
  },
  {
    id: "notebooks",
    nameHi: "नोटबुक्स",
    nameEn: "Notebooks",
    iconName: "BookOpen",
    colorTheme: "bg-emerald-50 text-emerald-700 border-emerald-150 hover:bg-emerald-100",
  },
  {
    id: "registers",
    nameHi: "रजिस्टर्स और स्पाइरल्स",
    nameEn: "Registers & Spirals",
    iconName: "BookCopy",
    colorTheme: "bg-amber-50 text-amber-700 border-amber-150 hover:bg-amber-100",
  },
  {
    id: "pens",
    nameHi: "पेंस",
    nameEn: "Pens",
    iconName: "Pencil",
    colorTheme: "bg-purple-50 text-purple-700 border-purple-150 hover:bg-purple-100",
  },
  {
    id: "toys",
    nameHi: "टॉय क्षेत्र",
    nameEn: "Toy Section",
    iconName: "Gamepad2",
    colorTheme: "bg-rose-50 text-rose-700 border-rose-150 hover:bg-rose-100",
  },
  {
    id: "sports",
    nameHi: "स्पोर्ट्स",
    nameEn: "Sports items",
    iconName: "Trophy",
    colorTheme: "bg-cyan-50 text-cyan-700 border-cyan-150 hover:bg-cyan-100",
  },
  {
    id: "gifts",
    nameHi: "गिफ्ट आइटम",
    nameEn: "Gift items",
    iconName: "Gift",
    colorTheme: "bg-indigo-50 text-indigo-700 border-indigo-150 hover:bg-indigo-100",
  },
  {
    id: "birthday",
    nameHi: "बर्थडे डेकोरेशन",
    nameEn: "Birthday Decoration",
    iconName: "Sparkles",
    colorTheme: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-150 hover:bg-fuchsia-100",
  },
  {
    id: "fancy",
    nameHi: "फैंसी वस्तुएं",
    nameEn: "Fancy Items",
    iconName: "Heart",
    colorTheme: "bg-pink-50 text-pink-700 border-pink-150 hover:bg-pink-100",
  },
  {
    id: "printout",
    nameHi: "प्रिंट आउट क्षेत्र",
    nameEn: "Print Out Section",
    iconName: "Printer",
    colorTheme: "bg-slate-150 text-slate-800 border-slate-200 hover:bg-slate-200",
  },
];

export const DEFAULT_PRODUCTS: Product[] = [
  // STATIONERY
  {
    id: "stat_pencils",
    nameEn: "Apsara Platinum Pencils Pack (10 Pcs)",
    nameHi: "अप्सरा प्लैटिनम पेंसिल पैक (10 नग)",
    price: 60,
    category: "stationery",
    imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=500&auto=format&fit=crop&q=80",
    description: "Extra dark lead pencil pack. Includes free eraser and sharpener.",
  },
  {
    id: "stat_colors",
    nameEn: "Doms Aqua Water Color Pens (12 Shades)",
    nameHi: "डोम्स एक्वा वाटर कलर पेन (12 शेड्स)",
    price: 80,
    category: "stationery",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&auto=format&fit=crop&q=80",
    description: "Bright, rich colors with unique durable tips. Perfect for students and drawing.",
  },
  {
    id: "stat_fevistik",
    nameEn: "Fevistik Super Glue Stick (15g)",
    nameHi: "फेविस्टिक सुपर ग्लू स्टिक (15 ग्राम)",
    price: 40,
    category: "stationery",
    imageUrl: "https://images.unsplash.com/photo-1590244921950-718ddeb4bf60?w=500&auto=format&fit=crop&q=80",
    description: "No-mess adhesive stick. Transparent and fast bonding paper glue.",
  },
  {
    id: "stat_geometry",
    nameEn: "Classmate Asteroid Geometry Box",
    nameHi: "क्लासमेट एस्टेरॉयड ज्योमेट्री बॉक्स",
    price: 150,
    category: "stationery",
    imageUrl: "https://images.unsplash.com/photo-1452830978618-d6feae7d0ffa?w=500&auto=format&fit=crop&q=80",
    description: "High-precision zinc compass and divider. Anti-rust tools inside.",
  },

  // NOTEBOOKS
  {
    id: "nb_classmate_single",
    nameEn: "Classmate Notebook Single Line (172 Pages)",
    nameHi: "क्लासमेट नोटबुक सिंगल लाइन (172 पेज)",
    price: 60,
    category: "notebooks",
    imageUrl: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&auto=format&fit=crop&q=80",
    description: "Eco-friendly elemental chlorine-free paper, smooth and bright white sheet.",
  },
  {
    id: "nb_drawing",
    nameEn: "Doms Drawing Book A4 Size",
    nameHi: "डोम्स ड्राइंग बुक ए4 साइज",
    price: 55,
    category: "notebooks",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
    description: "Guaranteed 120+ GSM heavy cartridge paper. Perfect for fine colors and pastel.",
  },

  // REGISTERS & SPIRALS
  {
    id: "reg_spiral_a4",
    nameEn: "Premium A4 Spiral Binding Register (300 Pages)",
    nameHi: "प्रीमियम ए4 स्पाइरल बाइंडिंग रजिस्टर (300 पेज)",
    price: 160,
    category: "registers",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&auto=format&fit=crop&q=80",
    description: "Sturdy plastic cover with dynamic high-durability spiral bound structure.",
  },
  {
    id: "reg_hardbound",
    nameEn: "Double Register Hardbound accounts (240 Pages)",
    nameHi: "डबल रजिस्टर हार्डबाउंड अकाउंट्स (240 पेज)",
    price: 130,
    category: "registers",
    imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format&fit=crop&q=80",
    description: "Stiff hard cardboard cover for ledger booking and bookkeeping.",
  },

  // PENS
  {
    id: "pen_v5",
    nameEn: "Pilot Hi-Tech V5 Liquid Gel Pen (Blue)",
    nameHi: "पायलट हाई-टेक वी5 लिक्विड जेल पेन (नीला)",
    price: 60,
    category: "pens",
    imageUrl: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&auto=format&fit=crop&q=80",
    description: "Fine stainless steel pipe head tip (0.5mm). Exceptionally clean Japanese flow ink.",
  },
  {
    id: "pen_trimax",
    nameEn: "Reynolds Trimax Liquid Gel Pen",
    nameHi: "रेनॉल्ड्स ट्राइमैक्स लिक्विड जेल पेन",
    price: 50,
    category: "pens",
    imageUrl: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=500&auto=format&fit=crop&q=80",
    description: "Water-proof gel ink pen. Double-writing flow and super-comfort grip.",
  },
  {
    id: "pen_xo_pack",
    nameEn: "Hauser XO Ball Pen Pack (5 Pcs)",
    nameHi: "हाउसर एक्सओ बॉल पेन पैक (5 नग)",
    price: 50,
    category: "pens",
    imageUrl: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=500&auto=format&fit=crop&q=80",
    description: "Low viscosity ink for ultra smooth writing index. Solid comfort grip.",
  },

  // TOY SECTION
  {
    id: "toy_cube",
    nameEn: "Dynamic 3x3 Smooth Speed Rubik Cube",
    nameHi: "डायनेमिक 3x3 स्मूथ स्पीड रूबिक क्यूब",
    price: 120,
    category: "toys",
    imageUrl: "https://images.unsplash.com/photo-1591244313327-2488e73934d4?w=500&auto=format&fit=crop&q=80",
    description: "Fast turning mechanism, anti-pop structure. Great memory challenge.",
  },
  {
    id: "toy_car",
    nameEn: "Hot Wheels Diecast Sport Toy Car (Assorted)",
    nameHi: "हॉट व्हील्स डाइकास्ट स्पोर्ट टॉय कार (मिश्रित)",
    price: 149,
    category: "toys",
    imageUrl: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=500&auto=format&fit=crop&q=80",
    description: "Authentic detailed premium die-cast vehicle toys, scaled 1:64 scale.",
  },

  // SPORTS ITEMS
  {
    id: "sp_cosco",
    nameEn: "Cosco Heavy Tennis Ball (Pack of 3)",
    nameHi: "कॉस्को हैवी टेनिस बॉल (3 का पैक)",
    price: 135,
    category: "sports",
    imageUrl: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=500&auto=format&fit=crop&q=80",
    description: "Heavy weight under-pressure tennis balls for cricket & leisure play.",
  },
  {
    id: "sp_skipping",
    nameEn: "PVC Gym Skipping/Jump Rope with Counter",
    nameHi: "पीवीसी जिम स्किपिंग/जंप रोप काउंटर के साथ",
    price: 120,
    category: "sports",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=80",
    description: "Tangle-free skipping rope with automatic counter tracker handle.",
  },

  // GIFT ITEMS
  {
    id: "gift_mug",
    nameEn: "Custom Ceramic Printed Coffee Mug",
    nameHi: "प्रीमियम प्रिंटेड सिरेमिक कॉफी मग",
    price: 199,
    category: "gifts",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
    description: "Microwave safe, durable ceramic, high-gloss sublimation printing.",
  },
  {
    id: "gift_frame",
    nameEn: "Luxury Vintage Brass Styled Photo Frame",
    nameHi: "लक्ज़री विंटेज पीतल स्टाइल फोटो फ्रेम",
    price: 260,
    category: "gifts",
    imageUrl: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=500&auto=format&fit=crop&q=80",
    description: "Perfect tabletop decoration gift for keeping sweet memories alive.",
  },

  // BIRTHDAY DECORATION
  {
    id: "bd_foil",
    nameEn: "Happy Birthday Golden Alphabet Foil Balloons",
    nameHi: "हैप्पी बर्थडे गोल्डन फॉयल बैलून सेट",
    price: 150,
    category: "birthday",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&auto=format&fit=crop&q=80",
    description: "Includes 13 individual alphabet foil balloons and inflating blow pipe.",
  },
  {
    id: "bd_lights",
    nameEn: "Warm White LED Fairy String Lights (10 meter)",
    nameHi: "वार्म व्हाइट एलईडी फेयरी स्ट्रिंग लाइट्स (10 मीटर)",
    price: 110,
    category: "birthday",
    imageUrl: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&auto=format&fit=crop&q=80",
    description: "USB powered, flexible copper string, perfect ambient party vibes.",
  },

  // FANCY ITEMS
  {
    id: "fancy_keychain",
    nameEn: "3D Cartoon Silicone Keychain Pack",
    nameHi: "3D कार्टून सिलिकॉन कीचेन",
    price: 49,
    category: "fancy",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
    description: "Trendy soft high-grade silicone keys holder, premium hook clip attachment.",
  },
];
