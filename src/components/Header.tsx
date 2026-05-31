/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { isFirebaseReady } from "../lib/firebase";
import LucideIcon from "./LucideIcon";

interface HeaderProps {
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
  onResetCatalog: () => void;
  resetLoading: boolean;
}

export default function Header({ isAdmin, setIsAdmin, onResetCatalog, resetLoading }: HeaderProps) {
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [passcodeError, setPasscodeError] = useState(false);

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowPasscodeModal(true);
      setPasscodeError(false);
      setPasscode("");
    }
  };

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "1234") {
      setIsAdmin(true);
      setShowPasscodeModal(false);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  return (
    <header className="relative w-full border-b border-slate-200 bg-white py-4 shadow-xs" id="app_header">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        
        {/* Logo and Brand Title */}
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600 text-white shadow-sm" id="store_logo">
              <LucideIcon name="Store" className="h-5.5 w-5.5" />
            </div>
            <div>
              <h1 className="font-sans text-2xl font-extrabold tracking-tight text-slate-800" id="brand_title_hi">
                घर की डिलाइट <span className="text-orange-600">Ghar Ki Delight</span>
              </h1>
              <p className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest italic" id="brand_subtitle_en">
                Apka Digital General Store • Premium Catalog
              </p>
            </div>
          </div>
          <p className="mt-1 text-center font-sans text-xs text-slate-500 sm:text-left" id="brand_description">
            स्टेशनरी, फैंसी, गिफ्ट्स और प्रिंटआउट्स का भरोसेमंद ऑनलाइन संग्रह।
          </p>
        </div>

        {/* Dynamic Controls & Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
          
          {/* Delivery Partner */}
          <div className="hidden lg:block text-right border-r border-slate-200 pr-3.5" id="delivery_partner_info">
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Delivery Partner</p>
            <p className="text-xs font-black text-teal-600">FAST & RELIABLE</p>
          </div>

          {/* Firestore Connection Indicator */}
          <div 
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
              isFirebaseReady 
                ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                : "bg-blue-50 text-blue-700 border-blue-200"
            }`}
            title={isFirebaseReady ? "Synced with Cloud Firestore!" : "Offline/Local Resilient Mode active"}
            id="db_status_badge"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isFirebaseReady ? "bg-emerald-500 animate-pulse" : "bg-blue-500"}`}></span>
            {isFirebaseReady ? "ऑनलाइन डेटाबेस / FireStore" : "स्थानीय मोड / Local App"}
          </div>

          {/* Admin Mode Trigger */}
          <button
            onClick={handleAdminToggle}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all shadow-sm ${
              isAdmin 
                ? "bg-orange-600 text-white hover:bg-orange-700" 
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200"
            }`}
            id="admin_mode_btn"
          >
            <LucideIcon name={isAdmin ? "Unlock" : "Lock"} className="h-3.5 w-3.5" />
            {isAdmin ? "प्रबंधक मोड: चालू" : "प्रबंधक मोड (Admin)"}
          </button>

          {/* Factory Reset strictly for admin demo support */}
          {isAdmin && (
            <button
              onClick={onResetCatalog}
              disabled={resetLoading}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
              id="reset_catalog_btn"
              title="Reset Catalog to default products"
            >
              <LucideIcon name="RefreshCw" className={`h-3 w-3 ${resetLoading ? "animate-spin" : ""}`} />
              डिफ़ॉल्ट सेट करें
            </button>
          )}
        </div>
      </div>

      {/* Admin Passcode Dialog */}
      <AnimatePresence>
        {showPasscodeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs" id="passcode_modal_overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-neutral-100"
              id="passcode_modal"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                <h3 className="font-sans text-base font-bold text-neutral-900">प्रबंधक प्रमाणीकरण (Admin Auth)</h3>
                <button 
                  onClick={() => setShowPasscodeModal(false)}
                  className="rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                  id="close_passcode_modal_btn"
                >
                  <LucideIcon name="X" className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-500 mb-1.5">
                    पासकोड दर्ज करें (Enter Passcode) *
                  </label>
                  <input
                    type="password"
                    placeholder="डिफ़ॉल्ट पासकोड: 1234"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    className={`w-full rounded-xl border px-3.5 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:outline-hidden ${
                      passcodeError ? "border-red-500 bg-red-50 text-red-900" : "border-neutral-200"
                    }`}
                    id="admin_passcode_input"
                    autoFocus
                  />
                  {passcodeError && (
                    <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-red-600">
                      <LucideIcon name="AlertCircle" className="h-3 w-3" />
                      गलत पासकोड! कृपया दोबारा प्रयास करें।
                    </p>
                  )}
                  <p className="mt-2 text-[11px] text-neutral-400">
                    * इस कैटलॉग में उत्पाद जोड़ने और हटाने के लिए <strong>1234</strong> डालें।
                  </p>
                </div>

                <div className="flex gap-2 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPasscodeModal(false)}
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100"
                    id="cancel_passcode_btn"
                  >
                    रद्द करें (Cancel)
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700 shadow-xs"
                    id="submit_passcode_btn"
                  >
                    सत्यापित करें (Unlock)
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
