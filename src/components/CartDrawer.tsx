'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  useEffect(() => {
    if (state?.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [state?.isOpen]);

  if (!state?.isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-card border-l border-border cart-slide-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div>
            <h2 className="font-syne text-lg font-semibold text-foreground tracking-wider uppercase">
              Your Cart
            </h2>
            {totalItems > 0 && (
              <p className="font-mono text-xs text-muted-foreground mt-0.5">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
            aria-label="Close cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {state?.items?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 border border-border flex items-center justify-center text-muted-foreground">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <div>
                <p className="font-syne font-semibold text-foreground mb-1">Your cart is empty</p>
                <p className="font-mono text-xs text-muted-foreground">Add pieces to begin your journey</p>
              </div>
              <Link
                href="/products"
                onClick={closeCart}
                className="btn-outline-bronze text-xs mt-2"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {state?.items?.map((item) => (
                <div key={`${item?.id}-${item?.finish}`} className="flex gap-4 py-4 border-b border-border">
                  {/* Image placeholder */}
                  <div className="w-16 h-16 leather-gradient flex-shrink-0 flex items-center justify-center">
                    <span className="text-sand/40 text-xs font-mono">IMG</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-syne font-semibold text-foreground text-sm truncate">{item?.name}</p>
                    {item?.finish && (
                      <p className="font-mono text-xs text-muted-foreground mt-0.5">{item?.finish}</p>
                    )}
                    <p className="font-mono text-xs text-primary mt-1">
                      ₱{item?.price?.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(item?.id, item?.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-mono text-sm text-foreground">
                          {item?.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item?.id, item?.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item?.id)}
                        className="text-xs font-mono text-muted-foreground hover:text-red-400 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="font-mono text-sm text-foreground font-medium">
                    ₱{(item?.price * item?.quantity)?.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state?.items?.length > 0 && (
          <div className="px-6 py-5 border-t border-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-mono text-sm text-muted-foreground uppercase tracking-wider">Subtotal</span>
              <span className="font-mono text-lg font-medium text-foreground">
                ₱{totalPrice?.toLocaleString()}
              </span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Shipping and taxes calculated at checkout
            </p>
            <button className="btn-bronze w-full justify-center text-sm">
              Proceed to Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}