/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import LucideIcon from "./LucideIcon";
import { Product } from "../types";

interface PrintCalculatorProps {
  onAddPrintJob: (printDetails: {
    product: Product;
    quantity: number;
    customDetails: {
      printType: 'bw' | 'color';
      totalPages: number;
      fileUrl: string;
    }
  }) => void;
}

export default function PrintCalculator({ onAddPrintJob }: PrintCalculatorProps) {
  const [printType, setPrintType] = useState<'bw' | 'color'>('bw');
  const [pages, setPages] = useState<number>(5);
  const [fileUrl, setFileUrl] = useState<string>("");
  const [isDoubleSided, setIsDoubleSided] = useState<boolean>(false);
  const [isAdded, setIsAdded] = useState(false);

  // Rate definitions
  const BW_RATE = 2; // Black & White ₹2 per page
  const COLOR_RATE = 10; // Color ₹10 per page

  const ratePerPage = printType === 'bw' ? BW_RATE : COLOR_RATE;
  // Calculate total price based on pages and rate
  const calculatedPrice = pages * ratePerPage;

  const handlePageChange = (delta: number) => {
    setPages(prev => Math.max(1, prev + delta));
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Formulate a custom Product representation of this specific print job
    const customPrintProduct: Product = {
      id: `print_${Date.now()}`,
      nameEn: `Document Printing (${printType === 'bw' ? 'B&W' : 'Color'}, ${pages} Pages)`,
      nameHi: `दस्तावेज़ प्रिंटआउट (${printType === 'bw' ? 'श्वेत-श्याम' : 'रंगीन'}, ${pages} पेज)`,
      price: calculatedPrice,
      category: "printout",
      description: `File Link: ${fileUrl ? fileUrl : 'No link pasted'}${isDoubleSided ? ' • Double-Sided' : ' • Single-Sided'}`,
    };

    onAddPrintJob({
      product: customPrintProduct,
      quantity: 1,
      customDetails: {
        printType,
        totalPages: pages,
        fileUrl: fileUrl,
      }
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      // Reset inputs after adding
      setFileUrl("");
      setPages(5);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-dashed border-orange-200 bg-orange-50/20 shadow-xs" 
      id="print_out_calculator_panel"
    >
      {/* Decorative Ribbon Header */}
      <div className="bg-linear-to-r from-orange-600 to-amber-500 px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
            <LucideIcon name="Printer" className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-sans text-lg font-bold">त्वरित दस्तावेज़ प्रिंट आउट (Print Out Calculator)</h3>
            <p className="font-sans text-xs text-orange-100">घर बैठे पीडीऍफ़ या दस्तावेज़ अपलोड करें और प्रिंट प्राप्त करें</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Rate Cards Information */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`rounded-xl border p-3 text-center transition-all ${printType === 'bw' ? 'bg-white border-orange-300 shadow-xs' : 'bg-neutral-50/50 border-neutral-100'}`}>
            <span className="block text-[11px] font-semibold text-neutral-400 uppercase">श्वेत-श्याम / Black & White</span>
            <span className="text-xl font-bold text-neutral-800">₹{BW_RATE}.00</span>
            <span className="block text-[10px] text-neutral-500">प्रति पृष्ठ (Per Side)</span>
          </div>
          <div className={`rounded-xl border p-3 text-center transition-all ${printType === 'color' ? 'bg-white border-orange-300 shadow-xs' : 'bg-neutral-50/50 border-neutral-100'}`}>
            <span className="block text-[11px] font-semibold text-neutral-400 uppercase">रंगीन / Colors Page</span>
            <span className="text-xl font-bold text-orange-600">₹{COLOR_RATE}.00</span>
            <span className="block text-[10px] text-neutral-500">प्रति पृष्ठ (Per Side)</span>
          </div>
        </div>

        <form onSubmit={handleAddToCart} className="space-y-4">
          {/* Print Type Selection */}
          <div>
            <span className="block text-xs font-semibold text-neutral-500 mb-2">1. प्रिंट का प्रकार चुनें (Select Print Type) *</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPrintType('bw')}
                className={`flex-1 flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition-all ${
                  printType === 'bw'
                    ? "bg-neutral-800 text-white border-neutral-800 shadow-xs"
                    : "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-55"
                }`}
                id="print_type_bw_btn"
              >
                <div className="h-3 w-3 rounded-full bg-white border border-neutral-400 flex items-center justify-center">
                  {printType === 'bw' && <div className="h-1.5 w-1.5 rounded-full bg-neutral-800" />}
                </div>
                Black & White (श्वेत-श्याम)
              </button>
              <button
                type="button"
                onClick={() => setPrintType('color')}
                className={`flex-1 flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition-all ${
                  printType === 'color'
                    ? "bg-orange-600 text-white border-orange-600 shadow-xs"
                    : "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-55"
                }`}
                id="print_type_color_btn"
              >
                <div className="h-3 w-3 rounded-full bg-white border border-neutral-400 flex items-center justify-center">
                  {printType === 'color' && <div className="h-1.5 w-1.5 rounded-full bg-orange-600" />}
                </div>
                Color (रंगीन)
              </button>
            </div>
          </div>

          {/* Sidedness */}
          <div className="flex items-center justify-between bg-neutral-50 p-3 rounded-xl border border-neutral-100">
            <div>
              <span className="block text-xs font-bold text-neutral-800">डबल साइड प्रिंट (Double-Sided Printing)</span>
              <span className="block text-[10px] text-neutral-400">पर्यावरण अनुकूल, कम कागज़ का उपयोग</span>
            </div>
            <button
              type="button"
              onClick={() => setIsDoubleSided(!isDoubleSided)}
              className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                isDoubleSided ? "bg-orange-600" : "bg-neutral-300"
              }`}
              id="double_sided_toggle"
            >
              <span
                className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  isDoubleSided ? "translate-x-4.5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Pages Count Incrementer */}
          <div>
            <label className="block text-xs font-semibold text-neutral-500 mb-1.5">2. पृष्ठों की कुल संख्या (Total Pages) *</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handlePageChange(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 active:scale-95"
                id="page_dec_btn"
              >
                <span className="font-bold text-lg">-</span>
              </button>
              
              <input
                type="number"
                min="1"
                max="500"
                value={pages}
                onChange={(e) => setPages(Math.max(1, Number(e.target.value)))}
                className="h-10 w-24 rounded-xl border border-neutral-200 bg-white text-center text-sm font-bold focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                id="page_count_input"
              />

              <button
                type="button"
                onClick={() => handlePageChange(1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 active:scale-95"
                id="page_inc_btn"
              >
                <span className="font-bold text-lg">+</span>
              </button>

              <span className="text-xs font-medium text-neutral-400">पृष्ठ (Total Sides)</span>
            </div>
          </div>

          {/* PDF Cloud sharing Link - matches the requested link-based interaction! */}
          <div>
            <label className="block text-xs font-semibold text-neutral-500 mb-1.5">
              3. डॉक्युमेंट लिंक (Google Drive/OneDrive, optional) *
            </label>
            <div className="relative">
              <input
                type="url"
                placeholder="https://drive.google.com/..."
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
                id="print_file_link"
              />
              <div className="absolute left-3 top-2.5 text-neutral-400">
                <LucideIcon name="Info" className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-1 text-[10px] text-neutral-400">
              * आप ऑर्डर के लिए अपनी फाइल का लिंक यहां पेस्ट करें ताकि हम सीधे प्रिंट ले सकें।
            </p>
          </div>

          {/* Pricing Estimation display */}
          <div className="mt-5 rounded-xl bg-orange-50/70 p-4 border border-orange-100 text-center">
            <span className="block text-xs font-bold text-neutral-500">अनुमानित लागत (Estimated Charge)</span>
            <span className="text-3xl font-black text-orange-600 font-mono">₹{calculatedPrice}.00</span>
            <span className="block text-[10px] text-neutral-400 mt-1">*{pages} पेज @ ₹{ratePerPage}/पेज</span>
          </div>

          {/* Add to Cart button */}
          <button
            type="submit"
            className={`w-full flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all shadow-xs ${
              isAdded 
                ? "bg-emerald-600 text-white hover:bg-emerald-700" 
                : "bg-orange-600 text-white hover:bg-orange-700 hover:shadow-md"
            }`}
            id="print_add_to_cart_btn"
          >
            <LucideIcon name={isAdded ? "Check" : "ShoppingCart"} className="h-4 w-4" />
            {isAdded ? "कार्ट में जोड़ा गया! (Print Added)" : "कार्ट में जोड़ें (Add Print Order)"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
