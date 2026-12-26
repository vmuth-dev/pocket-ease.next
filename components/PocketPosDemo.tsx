"use client";

import { useState } from "react";
import type { SiteCopy } from "@/lib/translations";
import { CheckCircleIcon, WifiOffIcon } from "./Icons";

interface Props {
  demo: SiteCopy["product"]["demo"];
}

export function PocketPosDemo({ demo }: Props) {
  const [isOffline, setIsOffline] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({ coffee: 1 });
  const [orderNumber, setOrderNumber] = useState(42);
  const [justCheckedOut, setJustCheckedOut] = useState(false);

  const addItem = (id: string) => {
    setJustCheckedOut(false);
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const clearCart = () => {
    setCart({});
    setJustCheckedOut(false);
  };

  const cartEntries = demo.menuItems
    .filter((item) => (cart[item.id] ?? 0) > 0)
    .map((item) => ({
      ...item,
      qty: cart[item.id],
      subtotal: item.price * cart[item.id],
    }));

  const total = cartEntries.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCheckout = () => {
    if (cartEntries.length === 0) return;
    setJustCheckedOut(true);
    setOrderNumber((n) => n + 1);
    setCart({});
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70 dark:border-slate-700/80 dark:bg-[#0F172A] dark:shadow-none">
      {/* Top Status + Simulator Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">{demo.header}</div>
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            #{String(orderNumber).padStart(3, "0")}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsOffline((prev) => !prev);
            setJustCheckedOut(false);
          }}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 transition-all ${
            isOffline
              ? "bg-amber-50 text-amber-800 ring-amber-300 hover:bg-amber-100 dark:bg-amber-950/70 dark:text-amber-300 dark:ring-amber-800"
              : "bg-emerald-50 text-emerald-700 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-800"
          }`}
        >
          {isOffline ? (
            <>
              <WifiOffIcon className="h-3 w-3" />
              {demo.offlineLabel}
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {demo.onlineLabel}
            </>
          )}
        </button>
      </div>

      {/* Prominent Toggle Prompt */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
        <span className="text-[11px] leading-snug text-slate-600 dark:text-slate-300">
          {demo.tryHint}
        </span>
        <button
          type="button"
          onClick={() => setIsOffline((prev) => !prev)}
          className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
            isOffline
              ? "bg-emerald-600 text-white hover:bg-emerald-700"
              : "bg-slate-900 text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          }`}
        >
          {isOffline ? demo.restoreOnlineBtn : demo.simulateOfflineBtn}
        </button>
      </div>

      {/* Quick Tap Menu */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {demo.menuItems.map((item) => {
          const count = cart[item.id] ?? 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => addItem(item.id)}
              className="group relative flex cursor-pointer flex-col items-start justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-left transition-all hover:border-emerald-400 hover:bg-emerald-50/60 active:scale-[0.98] dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/40"
            >
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#059669] px-1 text-[10px] font-bold text-white shadow-sm">
                  {count}
                </span>
              )}
              <span className="line-clamp-2 text-[11px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
                {item.name}
              </span>
              <span className="mt-2 text-xs font-bold text-[#059669] dark:text-emerald-400">
                ${item.price.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cart / Receipt Area */}
      <div className="mt-4 min-h-[84px] rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
        {justCheckedOut ? (
          <div className="flex flex-col items-center justify-center py-2 text-center">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
              <CheckCircleIcon className="h-4 w-4" />
              {demo.successToast}
            </div>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
              {demo.offlineSavedNote}
            </p>
          </div>
        ) : cartEntries.length === 0 ? (
          <div className="flex h-[58px] items-center justify-center text-center text-xs text-slate-400 dark:text-slate-500">
            {demo.emptyCart}
          </div>
        ) : (
          <div className="space-y-1.5">
            {cartEntries.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.qty}x
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900 dark:text-white">
                  ${item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total & Checkout */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {demo.totalLabel}
          </div>
          <div className="text-xl font-bold text-[#059669] dark:text-emerald-400">
            ${total.toFixed(2)}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {cartEntries.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {demo.clearBtn}
            </button>
          )}
          <button
            type="button"
            onClick={handleCheckout}
            disabled={cartEntries.length === 0}
            className="cursor-pointer rounded-xl bg-[#059669] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {demo.checkoutBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
