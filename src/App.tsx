/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "./types";
import { CATEGORIES } from "./data/catalogDefaults";
import { fetchProducts, saveProduct, removeProduct, resetCatalogStore } from "./lib/productsStore";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import ProductCard from "./components/ProductCard";
import PrintCalculator from "./components/PrintCalculator";
import CartSidebar from "./components/CartSidebar";
import AdminPanel from "./components/AdminPanel";
import BentoCategoryGrid from "./components/BentoCategoryGrid";
import LucideIcon from "./components/LucideIcon";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [resetLoading, setResetLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem("ghar_ki_delight_admin_active") === "true";
  });

  // Track and save Admin Mode state across refresh sessions
  const handleSetIsAdmin = (active: boolean) => {
    setIsAdmin(active);
    localStorage.setItem("ghar_ki_delight_admin_active", String(active));
  };

  // Sync / Load products from active storage layer
  const loadCatalog = async () => {
    try {
      setLoading(true);
      const catalog = await fetchProducts();
      setProducts(catalog);
    } catch (err) {
      console.error("Could not load products catalog list:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  // Admin: Add a new product
  const handleAddProduct = async (newProductPayload: Omit<Product, 'id'>) => {
    const freshId = `prod_${Date.now()}`;
    const productToSave: Product = {
      ...newProductPayload,
      id: freshId,
    };
    
    await saveProduct(productToSave);
    await loadCatalog(); // re-fetch the fresh database state
  };

  // Admin: Delete a product
  const handleDeleteProduct = async (id: string) => {
    await removeProduct(id);
    await loadCatalog(); // sync view state
    
    // Safety check: if deleted item was in cart, remove it
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  // Admin: Hard factory reset back to initial defaults
  const handleFactoryReset = async () => {
    if (confirm("चेतावनी: क्या आप वाकई पूरे स्टोर को डिफ़ॉल्ट श्रेणियों और उत्पादों के साथ रिसेट करना चाहते हैं?")) {
      try {
        setResetLoading(true);
        const resetCatalog = await resetCatalogStore();
        setProducts(resetCatalog);
        setCart([]); // Reset local user cart too
        alert("कैंटलॉग सफलतापूर्वक रिसेट किया गया! (Catalog reset completed)");
      } catch (err) {
        console.error("Failed factory reset:", err);
      } finally {
        setResetLoading(false);
      }
    }
  };

  // Client Cart Operations
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        // If already in cart, increment quantity
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add fresh item
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  // Client Custom Print Order Insertion
  const handleAddPrintOrder = (printDetails: {
    product: Product;
    quantity: number;
    customDetails: any;
  }) => {
    setCart(prev => [...prev, printDetails]);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty >= 1 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(Boolean); // safety guard
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Mapping dynamic counts for our Category Counter Badge indicators
  const productCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Filter products by searching and category filters
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    
    const titleEn = p.nameEn.toLowerCase();
    const titleHi = p.nameHi.toLowerCase();
    const tag = p.category.toLowerCase();
    const desc = (p.description || "").toLowerCase();

    const matchesSearch = 
      titleEn.includes(searchQuery) || 
      titleHi.includes(searchQuery) || 
      tag.includes(searchQuery) ||
      desc.includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFCFB] pb-16 font-sans text-neutral-800 antialiased" id="ghar_ki_delight_root">
      
      {/* Top Warning/Promotion Alert banner */}
      <div className="bg-orange-600 px-4 py-2 text-center text-xs font-black text-white shadow-xs" id="top_promo_banner">
        <span className="inline-flex items-center gap-1.5 uppercase tracking-wide">
          <LucideIcon name="Sparkles" className="h-3.5 w-3.5" />
          घर की डिलाइट: ₹399 से ऊपर के ऑर्डरों पर मुफ्त होम डिलीवरी! (Free Home Delivery Above ₹399)
        </span>
      </div>

      {/* Main Brand Header component */}
      <Header 
        isAdmin={isAdmin} 
        setIsAdmin={handleSetIsAdmin} 
        onResetCatalog={handleFactoryReset} 
        resetLoading={resetLoading}
      />

      {/* Dynamic pill category filter navigation */}
      <CategoryNav 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
        productCounts={productCounts}
      />

      {/* Primary body container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        
        {/* Secondary controls filter: Live Catalog search & title context */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-sans text-lg font-black text-neutral-900" id="catalog_grid_title">
              {selectedCategory === "all" 
                ? "सभी प्रोडक्ट्स (All Catalog Products)" 
                : CATEGORIES.find(c => c.id === selectedCategory)?.nameHi + " कैटलॉग"
              }
            </h2>
            <p className="font-sans text-xs text-neutral-400">
              {filteredProducts.length} उत्पाद खरीदने के लिए उपलब्ध हैं।
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              placeholder="उत्पाद का नाम, प्रकार या विवरण खोजें..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
              className="w-full rounded-xl border border-neutral-200 bg-white pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
              id="product_search_input"
            />
            <div className="absolute left-3 top-2.5 text-neutral-400">
              <LucideIcon name="Search" className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Master Catalog layout grid: left column main store, right column Cart */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4" id="main_catalog_columns">
          
          {/* Main store showcase (3/4 column) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* If Admin Mode is active, render the Add New Product form at the top */}
            {isAdmin && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
                id="admin_panel_wrapper"
              >
                <AdminPanel onAddProduct={handleAddProduct} />
              </motion.div>
            )}

            {/* Bento Grid Category Showcase Panel (render when category is "all" and search is empty) */}
            {selectedCategory === "all" && !searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
                id="bento_categories_dashboard"
              >
                <BentoCategoryGrid 
                  onSelectCategory={setSelectedCategory} 
                  productCounts={productCounts} 
                />
              </motion.div>
            )}

            {/* Special Section: If selected category is Printout, render the custom document print calculator */}
            {selectedCategory === "printout" && (
              <div className="mb-6" id="special_printout_calculator">
                <PrintCalculator onAddPrintJob={handleAddPrintOrder} />
              </div>
            )}

            {/* Product catalog display grid */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 text-neutral-400" id="catalog_loading_view">
                <LucideIcon name="RefreshCw" className="h-10 w-10 animate-spin text-orange-500 mb-2" />
                <span className="font-sans text-xs font-semibold">कैटलॉग लोड किया जा रहा है...</span>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white border border-neutral-100 rounded-2xl text-center px-4" id="no_products_view">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                  <LucideIcon name="AlertCircle" className="h-6 w-6" />
                </div>
                <h3 className="font-sans text-base font-extrabold text-neutral-800">कोई उत्पाद नहीं मिला!</h3>
                <p className="mt-1 font-sans text-xs text-neutral-400 max-w-sm">
                  सर्च कीवर्ड <strong>"{searchQuery}"</strong> या इस श्रेणी से संबंधित कोई वस्तु मौजूद नहीं है।
                </p>
                {selectedCategory !== "all" && (
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="mt-4 rounded-lg bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700 transition"
                  >
                    सभी श्रेणियों पर वापस जाएं
                  </button>
                )}
              </div>
            ) : (
              <motion.div 
                layout
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
                id="catalog_products_grid"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      isAdmin={isAdmin}
                      onDelete={handleDeleteProduct}
                      onAddToCart={handleAddToCart}
                      isInCart={cart.some(item => item.product.id === p.id)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>

          {/* Checkout Shopping Cart column (1/4 column) */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <CartSidebar 
                cartItems={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
              />
            </div>
          </div>

        </div>

        {/* Informative Shipping Notice & Terms footer detail */}
        <section className="mt-16 rounded-2xl bg-white border border-neutral-100 p-6 sm:p-8" id="store_policy_notice">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <LucideIcon name="ShoppingCart" className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold text-neutral-800">आसान व्हाट्सएप ऑर्डर</h4>
                <p className="mt-1 font-sans text-xs text-neutral-400 leading-normal">
                  सामान चुनें, कार्ट में जोड़ें और सीधे <strong>8882461887</strong> व्हाट्सएप पर भेजें। कोई अग्रिम भुगतान नहीं!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <LucideIcon name="Clock" className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold text-neutral-800">त्वरित होम डिलीवरी</h4>
                <p className="mt-1 font-sans text-xs text-neutral-400 leading-normal">
                  ₹399 से ऊपर के आर्डर पर <strong>निशुल्क होम डिलीवरी (FREE HOME DELIVERY)</strong>। ₹399 से कम होने पर मात्र ₹40 चार्ज।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <LucideIcon name="Printer" className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold text-neutral-800">दस्तावेज़ प्रिंट सुविधा</h4>
                <p className="mt-1 font-sans text-xs text-neutral-400 leading-normal">
                  कैलकुलेटर में अपनी फाइल का लिंक डालें, पेज चुनें। हम ब्लैक एंड वाइट (₹2) या कलर (₹10) प्रिंट करके सीधे आपके घर पहुंचाएंगे।
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Humble aesthetic page credits footer */}
      <footer className="mt-12 w-full text-center text-xs text-neutral-400 py-6 border-t border-neutral-100" id="brand_page_footer">
        <p>© 2026 घर की डिलाइट (Ghar Ki Delight) - स्टेशनरी और डिलाइट स्टोर।</p>
        <p className="mt-1">ऑर्डर हेल्पलाइन व्हाट्सएप नंबर: <strong>+91 888 2461887</strong></p>
      </footer>

    </div>
  );
}
