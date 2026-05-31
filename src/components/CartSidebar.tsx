/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CartItem } from "../types";
import LucideIcon from "./LucideIcon";

interface CartSidebarProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartSidebar({ cartItems, onUpdateQuantity, onRemoveItem, onClearCart }: CartSidebarProps) {
  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const FREE_DELIVERY_THRESHOLD = 399;
  const DELIVERY_CHARGE = 40;
  
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryCost = subtotal === 0 ? 0 : (isFreeDelivery ? 0 : DELIVERY_CHARGE);
  const grandTotal = subtotal + deliveryCost;

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    // Build WhatsApp order message text
    let message = "";
    message += "🛍️ *घर की डिलाइट (Ghar Ki Delight) - नया आर्डर* 🛍️\n";
    message += "----------------------------------------\n\n";
    
    cartItems.forEach((item, index) => {
      message += `*${index + 1}.* ${item.product.nameEn} ${item.product.nameHi ? `(${item.product.nameHi})` : ""}\n`;
      message += `   🔢 मात्रा (Qty): ${item.quantity} | 💰 मूल्य (Price): ₹${item.product.price * item.quantity} (₹${item.product.price} प्रत्येक)\n`;
      if (item.product.description && item.product.category === "printout") {
        message += `   🔗 दस्तावेज़ विवरण: ${item.product.description}\n`;
      }
      message += "\n";
    });

    message += "----------------------------------------\n";
    message += `🔹 *कुल आइटम राशि (Subtotal):* ₹${subtotal}\n`;
    message += `🔹 *डिलीवरी शुल्क (Delivery):* ${deliveryCost > 0 ? `₹${deliveryCost}` : "✓ मुफ़्त (FREE)"}\n`;
    message += `⭐ *कुल देय राशि (Grand Total):* *₹${grandTotal}*\n\n`;
    message += "----------------------------------------\n";
    message += "📬 कृपया मेरा आर्डर स्वीकार करें। धन्यवाद!";

    // Encode text for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918882461887?text=${encodedMessage}`;
    
    // Open in a new tab safely
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-xs" id="cart_sidebar_container">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between border-b border-neutral-150 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <LucideIcon name="ShoppingCart" className="h-5 w-5 text-orange-600" />
          <h3 className="font-sans text-base font-extrabold text-neutral-900">आपका कार्ट (Your Cart)</h3>
        </div>
        <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-bold text-orange-700 font-mono">
          {cartItems.length} items
        </span>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center text-neutral-400" id="empty_cart_view">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
            <LucideIcon name="ShoppingBag" className="h-6 w-6 text-neutral-400" />
          </div>
          <h4 className="font-sans text-sm font-bold text-neutral-600">कार्ट खाली है! (Cart is empty)</h4>
          <p className="mt-1 font-sans text-xs text-neutral-400">
            कैटलॉग से आइटम्स चुनने के लिए <strong>"जोड़ें"</strong> बटन दबाएं।
          </p>
        </div>
      ) : (
        /* Cart Items Listing */
        <div className="space-y-4">
          <div className="max-h-[340px] overflow-y-auto pr-1.5 space-y-3.5" id="cart_items_scroller">
            {cartItems.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start justify-between gap-3 rounded-xl bg-neutral-50 p-2.5 border border-neutral-100/60"
                id={`cart_item_${item.product.id}`}
              >
                <div className="flex-1">
                  <h4 className="font-sans text-xs font-bold text-neutral-900 line-clamp-1">
                    {item.product.nameEn}
                  </h4>
                  <p className="font-sans text-[11px] text-neutral-500 line-clamp-1">
                    {item.product.nameHi}
                  </p>
                  <span className="mt-1 block text-xs font-black text-rose-600 font-mono">
                    ₹{item.product.price * item.quantity} <span className="text-[10px] text-neutral-400 font-medium">(₹{item.product.price}/ea)</span>
                  </span>
                </div>

                {/* Quantity adjustments & delete */}
                <div className="flex flex-col items-end gap-1.5">
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-neutral-400 hover:text-red-600 transition p-1"
                    id={`remove_cart_${item.product.id}`}
                    title="Remove from cart"
                  >
                    <LucideIcon name="Trash2" className="h-3.5 w-3.5" />
                  </button>
                  
                  <div className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-1.5 py-0.5">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, -1)}
                      className="text-neutral-500 hover:text-orange-600 px-1 text-xs font-bold active:scale-90"
                      id={`dec_qty_${item.product.id}`}
                    >
                      -
                    </button>
                    <span className="text-xs font-extrabold text-neutral-800 font-mono min-w-[12px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 1)}
                      className="text-neutral-500 hover:text-orange-600 px-1 text-xs font-bold active:scale-90"
                      id={`inc_qty_${item.product.id}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pricing Totals Section */}
          <div className="space-y-2 border-t border-neutral-150 pt-4" id="cart_totals_panel">
            {/* Free Delivery Promo Message */}
            {!isFreeDelivery ? (
              <div 
                className="flex items-start gap-2 rounded-xl bg-orange-50 border border-orange-100 p-3 text-left animate-pulse"
                id="free_shipping_promo"
              >
                <LucideIcon name="AlertCircle" className="h-4.5 w-4.5 text-orange-600 shrink-0 mt-0.5" />
                <div className="text-xs font-medium text-orange-850">
                  मुफ़्त होम डिलीवरी के लिए <strong>₹{FREE_DELIVERY_THRESHOLD - subtotal}</strong> और जोड़ें!
                  <span className="block text-[10px] text-orange-600 font-normal mt-0.5">
                    सिर्फ ₹399 से कम के आर्डर पर ₹40 डिलीवरी चार्ज लगता है।
                  </span>
                </div>
              </div>
            ) : (
              <div 
                className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-100 p-2.5 text-left"
                id="free_shipping_unlocked"
              >
                <LucideIcon name="Check" className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                <div className="text-xs font-bold text-emerald-800">
                  🎉 बधाई हो! मुफ़्त होम डिलीवरी अनलॉक (Free Delivery!)
                </div>
              </div>
            )}

            {/* Price breakdown */}
            <div className="space-y-1 text-xs pt-1.5">
              <div className="flex justify-between text-neutral-600">
                <span>सामान की राशि (Subtotal):</span>
                <span className="font-bold font-mono text-neutral-800">₹{subtotal}.00</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>होम डिलीवरी शुल्क (Delivery):</span>
                <span className={`font-bold font-mono ${deliveryCost > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {deliveryCost > 0 ? `₹${deliveryCost}.00` : "मुफ़्त (FREE)"}
                </span>
              </div>
              
              <div className="flex justify-between border-t border-neutral-100 pt-2 text-sm font-black text-neutral-900 mt-1">
                <span>कुल देय मूल्य (Grand Total):</span>
                <span className="text-rose-600 font-mono text-base">₹{grandTotal}.00</span>
              </div>
            </div>

            {/* Checkout Actions Buttons */}
            <div className="space-y-2 pt-2.5">
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-5 py-3.5 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-green-200/50 transition active:scale-98 cursor-pointer"
                id="whatsapp_checkout_btn"
              >
                <LucideIcon name="MessageSquare" className="h-5 w-5 shrink-0" />
                <div className="flex flex-col items-start text-left leading-normal">
                  <span className="text-[9px] uppercase tracking-wider font-black text-white/90 leading-none">Order on WhatsApp</span>
                  <span className="text-xs font-black tracking-wide mt-0.5">व्हाट्सएप आर्डर (+91 8882461887)</span>
                </div>
              </button>

              <button
                onClick={onClearCart}
                className="w-full text-center text-[11px] font-bold text-neutral-400 hover:text-neutral-700 py-1 transition"
                id="clear_cart_btn"
              >
                कार्ट खाली करें (Clear Cart List)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
