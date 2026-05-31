/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CATEGORIES } from "../data/catalogDefaults";
import LucideIcon from "./LucideIcon";

interface BentoCategoryGridProps {
  onSelectCategory: (id: string) => void;
  productCounts: Record<string, number>;
}

export default function BentoCategoryGrid({ onSelectCategory, productCounts }: BentoCategoryGridProps) {
  // Extract counts
  const totalProducts = Object.values(productCounts).reduce((a, b) => a + b, 0);

  // Helper to safely get counts
  const countOf = (id: string) => productCounts[id] || 0;

  return (
    <div className="w-full space-y-4" id="bento_category_grid_section">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-sans text-sm font-bold tracking-wider uppercase text-slate-500">
            श्रेणियां खोजें (Explore Our Bento Catalog)
          </h3>
          <p className="font-sans text-xs text-slate-400">
            विभिन्न कैटलॉग श्रेणियों पर क्लिक करें और सीधे खरीदें।
          </p>
        </div>
        <span className="text-[11px] font-bold text-slate-500 bg-slate-100 rounded-full px-3 py-1 font-mono">
          {totalProducts} Items Total
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="bento_cards_layout">
        
        {/* ROW 1 CARD 1: STATIONERY (2 columns wide) */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("stationery")}
          className="sm:col-span-2 bg-orange-50 border border-orange-150 rounded-2xl p-6 flex flex-col justify-between hover:bg-orange-100/70 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] relative overflow-hidden group"
          id="bento_card_stationery"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-orange-600 text-white text-[9px] font-bold rounded uppercase tracking-widest">Best Seller</span>
              <span className="text-[10px] text-orange-700 bg-orange-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
                {countOf("stationery")} Items
              </span>
            </div>
            <h2 className="text-3xl font-extrabold mt-3 text-slate-800 font-sans flex items-center gap-2">
              स्टेशनरी <span className="text-orange-600 font-normal">Stationery</span>
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-md">
              फाइल्स, फोल्डर्स, कैंची, टेप, और अन्य रोजमर्रा की स्टेशनरी जरूरतें। (Files, Folders, Scissors, Tape, and more.)
            </p>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white shadow-xs group-hover:rotate-6 transition">
              <LucideIcon name="PenTool" className="h-4.5 w-4.5" />
            </div>
            <div className="text-xs font-bold text-orange-700 group-hover:translate-x-1 transition">कलेक्शन खोलें Explore Collection →</div>
          </div>
        </motion.div>

        {/* ROW 1 CARD 2: NOTEBOOKS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("notebooks")}
          className="bg-blue-50 border border-blue-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-blue-105 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_notebooks"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white shadow-xs">
              <LucideIcon name="BookOpen" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-blue-700 bg-blue-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("notebooks")} Items
            </span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800">नोटबुक्स (Notebooks)</h2>
            <p className="text-[11px] text-slate-500 mt-1">A4, A5, सिंगल और डबल लाइन कॉपी।</p>
          </div>
          <div className="text-right text-xs font-extrabold text-blue-700 group-hover:underline">खरीदें Shop →</div>
        </motion.div>

        {/* ROW 1 CARD 3: FANCY ITEMS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("fancy")}
          className="bg-purple-50 border border-purple-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-purple-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_fancy"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500 text-white shadow-xs">
              <LucideIcon name="Heart" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-purple-700 bg-purple-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("fancy")} Items
            </span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800">फैंसी सामान (Fancy)</h2>
            <p className="text-[11px] text-slate-500 mt-1">फैशनेबल कीचेन, एसेसरीज और सुंदर उपहार।</p>
          </div>
          <div className="text-right text-xs font-bold text-purple-700">चुनें Select →</div>
        </motion.div>

        {/* ROW 2 CARD 1: REGISTERS & SPIRALS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("registers")}
          className="bg-emerald-50 border border-emerald-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-emerald-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_registers"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-xs">
              <LucideIcon name="BookCopy" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-emerald-700 bg-emerald-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("registers")} Items
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-850 leading-tight">रजिस्टर्स और स्पाइरल्स (Registers)</h2>
            <p className="text-[11px] text-slate-500 mt-1">ऑफिस और कॉलेज इस्तेमाल के लिए रजिस्टर्स।</p>
          </div>
          <div className="text-right text-xs font-bold text-emerald-700 underline group-hover:text-emerald-800">देखें View All →</div>
        </motion.div>

        {/* ROW 2 CARD 2: PENS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("pens")}
          className="bg-indigo-50 border border-indigo-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-indigo-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_pens"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500 text-white shadow-xs">
              <LucideIcon name="Pencil" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-indigo-700 bg-indigo-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("pens")} Items
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">लिखने के पेंस (Pens)</h2>
            <p className="text-[11px] text-slate-500 mt-1">शाइन जेल पेंस, बॉल पेंस, कलर्स और अन्य टूल्स।</p>
          </div>
          <div className="text-right text-xs font-bold text-indigo-700 group-hover:underline">चुनें Select →</div>
        </motion.div>

        {/* ROW 2 CARD 3: TOY SECTION (HOSPITALITY/SPANNING - Height 2 Rows on lg) */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("toys")}
          className="lg:row-span-2 bg-yellow-50 border border-yellow-150 rounded-2xl p-6 flex flex-col justify-between hover:bg-yellow-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[336px] relative overflow-hidden group"
          id="bento_card_toys"
        >
          <div className="flex justify-between items-start z-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500 text-white shadow-sm group-hover:rotate-12 transition">
              <LucideIcon name="Gamepad2" className="h-5 w-5" />
            </div>
            <span className="text-[10px] text-yellow-805 bg-yellow-200/50 rounded-full px-2.5 py-0.5 font-extrabold font-mono">
              {countOf("toys")} Items
            </span>
          </div>
          <div className="my-auto py-4 z-10">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none">
              खिलौने क्षेत्र<br/><span className="text-yellow-600 block mt-2 text-2xl font-black font-sans">Toy Section</span>
            </h2>
            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              बच्चों के मजेदार खेल, पज़ल्स, एक्शन फिगर्स और रचनात्मक गिफ्ट्स। (Kids Games, Puzzles & Figures).
            </p>
          </div>
          <div className="h-28 w-28 bg-yellow-400 absolute -bottom-8 -right-8 rounded-full opacity-15 blur-sm z-0"></div>
          <div className="text-xs font-black text-yellow-800 z-10 group-hover:translate-x-1 transition flex items-center gap-1.5 mt-2">
            ब्राउज करें Browse Toys <LucideIcon name="ChevronRight" className="h-3.5 w-3.5" />
          </div>
        </motion.div>

        {/* ROW 2 CARD 4: SPORTS ITEMS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("sports")}
          className="bg-red-50 border border-red-155 rounded-2xl p-5 flex flex-col justify-between hover:bg-red-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_sports"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-white shadow-xs">
              <LucideIcon name="Trophy" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-red-700 bg-red-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("sports")} Items
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">खेलकूद (Sports Items)</h2>
            <p className="text-[11px] text-slate-500 mt-1">क्रिकेट, बैडमिंटन रस्सियाँ और अन्य आउटडोर खेल।</p>
          </div>
          <div className="text-right text-xs font-extrabold text-red-700 group-hover:underline">ऑर्डर Order →</div>
        </motion.div>

        {/* ROW 3 CARD 1: GIFT ITEMS */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("gifts")}
          className="bg-rose-50 border border-rose-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-rose-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_gifts"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white shadow-xs">
              <LucideIcon name="Gift" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-rose-700 bg-rose-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("gifts")} Items
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">गिफ्ट आइटम्स (Gift Items)</h2>
            <p className="text-[11px] text-slate-500 mt-1">हर अवसर के लिए सुंदर और उपयोगी उपहार।</p>
          </div>
          <div className="text-right text-xs font-bold text-rose-700">अभी आर्डर करें Buy →</div>
        </motion.div>

        {/* ROW 3 CARD 2: BIRTHDAY DECO */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("birthday")}
          className="bg-pink-50 border border-pink-150 rounded-2xl p-5 flex flex-col justify-between hover:bg-pink-100 transition-all duration-300 cursor-pointer shadow-xs min-h-[160px] group"
          id="bento_card_birthday"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500 text-white shadow-xs">
              <LucideIcon name="Sparkles" className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] text-pink-700 bg-pink-100/60 rounded-full px-2 py-0.5 font-bold font-mono">
              {countOf("birthday")} Items
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800">बर्थडे डेको (Birthday)</h2>
            <p className="text-[11px] text-slate-500 mt-1">गोल्ड बैलून, लाइट स्ट्रिंग्स व अन्य डेकोरेशन।</p>
          </div>
          <div className="text-right text-xs font-bold text-pink-700 uppercase tracking-wider">उत्सव Festive →</div>
        </motion.div>

        {/* (TOY SECTION IS CENTER SPAN FOR POSITION 3 IN THE ROW MATRIX) */}

        {/* ROW 3 CARD 4: PRINT OUT OUTLET */}
        <motion.div
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectCategory("printout")}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:bg-slate-800 transition-all duration-300 cursor-pointer shadow-md text-white min-h-[160px] group"
          id="bento_card_printout"
        >
          <div className="flex justify-between items-start">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white shadow-xs group-hover:scale-105 transition">
              <LucideIcon name="Printer" className="h-4.5 w-4.5" />
            </div>
            <div className="flex items-center gap-1 text-[9px] text-teal-400 font-bold bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              LIVE
            </div>
          </div>
          <div>
            <h2 className="text-lg font-bold">प्रिंट आउट स्टेशन (Print Out)</h2>
            <p className="text-xs text-slate-300 mt-1">A4 श्वेत-श्याम (₹2) व रंगीन (₹10) दस्तावेज़ प्रिंटिंग सुविधा।</p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-orange-400 font-bold group-hover:underline">
            कैलकुलेटर खोलें Calculate Price →
          </div>
        </motion.div>

      </div>
    </div>
  );
}
