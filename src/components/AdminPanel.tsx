/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { CATEGORIES } from "../data/catalogDefaults";
import { Product } from "../types";
import LucideIcon from "./LucideIcon";

interface AdminPanelProps {
  onAddProduct: (product: Omit<Product, 'id'>) => Promise<void>;
}

export default function AdminPanel({ onAddProduct }: AdminPanelProps) {
  const [nameEn, setNameEn] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [category, setCategory] = useState("stationery");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [errorText, setErrorText] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  // Auto placeholder picker based on category selection
  const handleCategoryChange = (catId: string) => {
    setCategory(catId);
    // Suggest some realistic Unsplash wallpaper queries if image empty
    if (!imageUrl) {
      const presets: Record<string, string> = {
        stationery: "https://images.unsplash.com/photo-1452830978618-d6feae7d0ffa?w=500&auto=format&fit=crop&q=80",
        notebooks: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500&auto=format&fit=crop&q=80",
        registers: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&auto=format&fit=crop&q=80",
        pens: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&auto=format&fit=crop&q=80",
        toys: "https://images.unsplash.com/photo-1591244313327-2488e73934d4?w=500&auto=format&fit=crop&q=80",
        sports: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=500&auto=format&fit=crop&q=80",
        gifts: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
        birthday: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&auto=format&fit=crop&q=80",
        fancy: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
        printout: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&auto=format&fit=crop&q=80"
      };
      setImageUrl(presets[catId] || "");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setSuccess(false);

    // Validation
    if (!nameEn.trim()) {
      setErrorText("अंग्रेजी नाम दर्ज करना आवश्यक है! (English Name is required)");
      return;
    }
    if (price === "" || isNaN(Number(price)) || Number(price) < 0) {
      setErrorText("कृपया एक वैध कीमत दर्ज करें! (Please enter a valid price)");
      return;
    }

    try {
      setSaving(true);
      await onAddProduct({
        nameEn: nameEn.trim(),
        nameHi: nameHi.trim() || nameEn.trim(), // fallback to English if Hindi left empty
        price: Number(price),
        category,
        imageUrl: imageUrl.trim(),
        description: description.trim(),
      });

      // Clear form
      setNameEn("");
      setNameHi("");
      setPrice("");
      setImageUrl("");
      setDescription("");
      setSuccess(true);
      
      // Auto dismiss success toast
      setTimeout(() => {
        setSuccess(false);
      }, 4000);
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : "उत्पाद जोड़ने में त्रुटि हुई! (Error saving product)");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/10 p-5 shadow-xs" id="admin_form_container">
      {/* Admin Panel Header */}
      <div className="flex items-center gap-2.5 border-b border-amber-200 pb-3 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-white shadow-xs">
          <LucideIcon name="Plus" className="h-4.5 w-4.5" />
        </div>
        <div>
          <h3 className="font-sans text-sm font-extrabold text-neutral-900">नया उत्पाद जोड़ें (Add New Product)</h3>
          <p className="font-sans text-[11px] text-amber-700">यह आइटम वर्तमान कैटलॉग में तुरंत जोड दिया जाएगा।</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* En and Hi Names */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">
              उत्पाद का नाम (English) *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Classmate Premium A4 Notebook"
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              id="new_prod_name_en"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">
              उत्पाद का नाम (Hindi / हिन्दी, optional)
            </label>
            <input
              type="text"
              placeholder="जैसे: क्लासमेट प्रीमियम नोटबुक"
              value={nameHi}
              onChange={(e) => setNameHi(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              id="new_prod_name_hi"
            />
          </div>
        </div>

        {/* Category & Pricing */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">
              श्रेणी (Choose Category) *
            </label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              id="new_prod_category"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nameEn} ({cat.nameHi})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-600 mb-1">
              मूल्य / Price (INR ₹) *
            </label>
            <input
              type="number"
              required
              min="0"
              placeholder="e.g. 150"
              value={price}
              onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              id="new_prod_price"
            />
          </div>
        </div>

        {/* Image URL text input */}
        <div>
          <label className="block text-xs font-bold text-neutral-600 mb-1">
            उत्पाद फोटो लिंक (Image Link / URL, optional)
          </label>
          <input
            type="url"
            placeholder="https://images.unsplash.com/..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
            id="new_prod_image_url"
          />
          <p className="mt-1 text-[10px] text-neutral-400">
            * आप किसी भी अनस्प्लैश या वेब इमेज यूआरएल को पेस्ट कर सकते हैं। खली छोड़ने पर डिफ़ॉल्ट फोटो चुनी जाएगी।
          </p>
        </div>

        {/* Description or Link - matches link-based layout! */}
        <div>
          <label className="block text-xs font-bold text-neutral-600 mb-1">
            विवरण या कैटलॉग लिंक (Description or URL Link)
          </label>
          <textarea
            placeholder="उत्पाद का संक्षिप्त विवरण लिखें या कोई भी विवरण वेब-पेज लिंक पेस्ट करें"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
            id="new_prod_desc"
          />
          <p className="mt-1 text-[10px] text-neutral-400">
            * यदि आप यहां कोई भी वेबसाइट लिंक (जैसे www.google.com) डालेंगे, तो ग्राहक उस पर क्लिक कर लिंक खोल पाएंगे।
          </p>
        </div>

        {/* Display feedback status alerts */}
        {errorText && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700 border border-red-150" id="admin_form_error">
            <LucideIcon name="AlertCircle" className="h-4 w-4 shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700 border border-emerald-150 animate-bounce" id="admin_form_success">
            <LucideIcon name="Check" className="h-4 w-4 shrink-0" />
            <span>उत्पाद सफलतापूर्वक कैटलॉग में जोड़ा गया! (Product Added Successfully)</span>
          </div>
        )}

        {/* Add Product Submit Button */}
        <button
          type="submit"
          disabled={saving}
          className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-4 py-3 text-xs font-bold text-white hover:bg-amber-600 transition shadow-xs hover:shadow-md disabled:opacity-50 cursor-pointer"
          id="new_prod_submit_btn"
        >
          {saving ? (
            <>
              <LucideIcon name="RefreshCw" className="h-4 w-4 animate-spin" />
              <span>सहेजा जा रहा है... (Saving...)</span>
            </>
          ) : (
            <>
              <LucideIcon name="Plus" className="h-4 w-4" />
              <span>उत्पाद कैटलॉग में शामिल करें (Save Product)</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
