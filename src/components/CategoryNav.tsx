/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CATEGORIES } from "../data/catalogDefaults";
import { Category } from "../types";
import LucideIcon from "./LucideIcon";

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  productCounts: Record<string, number>;
}

export default function CategoryNav({ selectedCategory, onSelectCategory, productCounts }: CategoryNavProps) {
  const totalProducts = Object.values(productCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full border-b border-neutral-100 bg-white shadow-xs" id="category_filter_bar">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <label className="block text-[11px] font-bold tracking-wider uppercase text-neutral-400 mb-2">
          श्रेणियां खोजें (Browse By Category)
        </label>
        
        {/* Horizontal Scroll Pill Strip */}
        <div 
          className="flex w-full items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-neutral-200"
          id="scroll_categories"
        >
          {/* ALL CATEGORIES TAB */}
          <button
            onClick={() => onSelectCategory("all")}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
              selectedCategory === "all"
                ? "border-orange-500 bg-orange-600 text-white shadow-xs"
                : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-150"
            }`}
            id="cat_tab_all"
          >
            <LucideIcon name="ShoppingBag" className="h-3.5 w-3.5" />
            <div className="flex flex-col items-start leading-tight">
              <span className="text-[11px] font-medium opacity-80">सभी वस्तुएं</span>
              <span className="text-xs font-bold font-sans">All Items</span>
            </div>
            <span className={`rounded-full px-1.5 py-0.2 text-[10px] ${
              selectedCategory === "all" ? "bg-orange-700 text-white" : "bg-neutral-200 text-neutral-800"
            }`}>
              {totalProducts}
            </span>
          </button>

          {/* INDIVIDUAL CATEGORIES TABS */}
          {CATEGORIES.map((cat: Category) => {
            const count = productCounts[cat.id] || 0;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-600 text-white shadow-sm"
                    : `${cat.colorTheme} border-neutral-200`
                }`}
                id={`cat_tab_${cat.id}`}
              >
                <LucideIcon name={cat.iconName} className="h-3.5 w-3.5" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-medium opacity-85">{cat.nameHi}</span>
                  <span className="text-xs font-bold">{cat.nameEn}</span>
                </div>
                {cat.id !== "printout" && (
                  <span className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    isSelected ? "bg-orange-700 text-white" : "bg-white/70 text-neutral-800 border border-neutral-100"
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
