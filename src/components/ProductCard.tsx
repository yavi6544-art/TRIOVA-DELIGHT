/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import LucideIcon from "./LucideIcon";
import { CATEGORIES } from "../data/catalogDefaults";

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onDelete: (id: string) => void | Promise<void>;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export default function ProductCard({ product, isAdmin, onDelete, onAddToCart, isInCart }: ProductCardProps) {
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Find category designators
  const catInfo = CATEGORIES.find(c => c.id === product.category);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening details dialog
    if (confirm(`क्या आप वाकई "${product.nameEn}" को हटाना चाहते हैं?`)) {
      setIsDeleting(true);
      setTimeout(() => {
        onDelete(product.id);
      }, 300);
    }
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleOpenLink = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Check if product description itself is a valid URL link or web address
  const isUrl = (str?: string) => {
    if (!str) return false;
    return str.startsWith("http://") || str.startsWith("https://") || str.includes("www.") || str.includes(".com");
  };

  return (
    <>
      <motion.div
        layout
        exit={{ opacity: 0, scale: 0.9 }}
        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-100 bg-white p-3 shadow-xs hover:-translate-y-1 hover:border-orange-100 hover:shadow-md transition-all duration-300 cursor-pointer"
        onClick={() => setShowDetailDialog(true)}
        id={`product_card_${product.id}`}
      >
        {/* Admin Delete Action Indicator */}
        {isAdmin && (
          <button
            onClick={handleDeleteClick}
            disabled={isDeleting}
            className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-sm transition hover:bg-red-50 hover:text-red-700 active:scale-90"
            id={`delete_product_${product.id}`}
            title="Delete this product"
          >
            <LucideIcon name="Trash2" className="h-4 w-4" />
          </button>
        )}

        {/* Product Image Panel */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-50 mb-3 group-hover:opacity-95 transition-all">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.nameEn}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-neutral-350 bg-neutral-100/60 p-4">
              <LucideIcon name={catInfo?.iconName || "ShoppingBag"} className="h-10 w-10 text-neutral-300 mb-1" />
              <span className="text-[10px] text-neutral-400 font-medium">No Photo</span>
            </div>
          )}
          
          {/* Category Tag overlay */}
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-white/90 backdrop-blur-xs px-2 py-0.5 text-[9px] font-bold text-neutral-700 shadow-xs uppercase border border-neutral-100">
            <LucideIcon name={catInfo?.iconName || "BookingBag"} className="h-2.5 w-2.5 text-neutral-500" />
            {catInfo?.nameEn}
          </span>
        </div>

        {/* Info detail and titles */}
        <div className="flex flex-col flex-1 px-1">
          <span className="text-[10px] font-medium text-neutral-400 font-sans" id={`prod_cat_${product.id}`}>
            {catInfo?.nameHi || "कैटलॉग"}
          </span>
          <h4 className="font-sans text-xs font-bold text-neutral-800 line-clamp-1 leading-normal" id={`prod_title_hi_${product.id}`}>
            {product.nameHi}
          </h4>
          <h3 className="font-sans text-sm font-extrabold text-neutral-900 group-hover:text-orange-600 transition line-clamp-1" id={`prod_title_en_${product.id}`}>
            {product.nameEn}
          </h3>
          
          <p className="mt-1 text-center font-sans text-[11px] text-neutral-400 line-clamp-1 h-4 text-left">
            {product.description || "विवरण देखने के लिए क्लिक करें"}
          </p>
        </div>

        {/* Price & Cart Actions Panel */}
        <div className="mt-3 flex items-center justify-between border-t border-neutral-50 pt-3">
          <div className="flex flex-col">
            <span className="text-[10px] text-neutral-400 font-sans uppercase">कीमत / Rate</span>
            <span className="text-base font-black text-rose-600 font-mono">₹{product.price}</span>
          </div>

          <button
            onClick={handleAddToCartClick}
            className={`flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-bold transition duration-200 active:scale-95 ${
              isInCart
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-orange-600 text-white hover:bg-orange-700 shadow-xs"
            }`}
            id={`add_cart_btn_${product.id}`}
          >
            <LucideIcon name={isInCart ? "Check" : "Plus"} className="h-3.5 w-3.5" />
            {isInCart ? "जोड़ा गया" : "जोड़ें (+)"}
          </button>
        </div>
      </motion.div>

      {/* Elegant Details Dialog on card click */}
      <AnimatePresence>
        {showDetailDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs" id={`detail_modal_overlay_${product.id}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl border border-neutral-100"
              id={`detail_modal_${product.id}`}
            >
              {/* Image Banner */}
              <div className="relative aspect-video w-full bg-neutral-100">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.nameEn}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-50 text-neutral-300">
                    <LucideIcon name={catInfo?.iconName || "ShoppingBag"} className="h-14 w-14" />
                  </div>
                )}
                
                {/* Close Button top-right */}
                <button
                  onClick={() => setShowDetailDialog(false)}
                  className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-700 shadow-sm hover:bg-white hover:text-black transition"
                  id={`close_detail_${product.id}`}
                >
                  <LucideIcon name="X" className="h-4 w-4" />
                </button>
              </div>

              {/* Product Info Space */}
              <div className="p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700 mb-2 border border-orange-100 uppercase">
                  <LucideIcon name={catInfo?.iconName || "ShoppingBag"} className="h-3 w-3" />
                  {catInfo?.nameEn} | {catInfo?.nameHi}
                </span>

                <h3 className="font-sans text-lg font-black text-neutral-950 mb-0.5 leading-snug">
                  {product.nameHi}
                </h3>
                <h4 className="font-sans text-base font-extrabold text-neutral-800 mb-3 uppercase tracking-wider">
                  {product.nameEn}
                </h4>

                <p className="font-sans text-xs text-neutral-600 bg-neutral-50/80 p-3 rounded-xl border border-neutral-100 mb-4 whitespace-pre-line leading-relaxed">
                  {product.description || "इस उत्पाद के लिए कोई विशेष विवरण नहीं दिया गया है। यह कैटलॉग में ऑर्डर के लिए उपलब्ध है।"}
                </p>

                {/* Display click-link if custom link was loaded into description */}
                {isUrl(product.description) && (
                  <button
                    onClick={(e) => handleOpenLink(e, product.description!)}
                    className="mb-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50/50 px-4 py-2.5 text-xs font-extrabold text-orange-700 hover:bg-orange-50 hover:text-orange-850 transition"
                    id={`view_external_link_${product.id}`}
                  >
                    <LucideIcon name="ChevronRight" className="h-4 w-4" />
                    कैटलॉग लिंक खोलें (Open Link)
                  </button>
                )}

                {/* Foot Pricing & Buying bar */}
                <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-2">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-neutral-400 font-bold uppercase tracking-wider">Catalog Price</span>
                    <span className="text-2xl font-black text-rose-600 font-mono">₹{product.price}.00</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowDetailDialog(false)}
                      className="rounded-xl px-4 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 transition"
                    >
                      वापस (Back)
                    </button>
                    <button
                      onClick={(e) => {
                        handleAddToCartClick(e);
                        setShowDetailDialog(false);
                      }}
                      className={`flex items-center gap-1.5 rounded-xl px-4.5 py-2.5 text-xs font-bold transition shadow-xs ${
                        isInCart
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-orange-600 text-white hover:bg-orange-700"
                      }`}
                      id={`detail_add_cart_btn_${product.id}`}
                    >
                      <LucideIcon name={isInCart ? "Check" : "ShoppingCart"} className="h-4 w-4" />
                      {isInCart ? "कार्ट में है" : "ऑर्डर लिस्ट में जोड़ें"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
