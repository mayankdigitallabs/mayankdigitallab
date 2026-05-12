"use client";

import Script from "next/script";
import { useState } from "react";

declare global {
  interface Window {
    Razorpay?: any;
  }
}

const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

export default function CheckoutClient() {
  const [amount, setAmount] = useState(499);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  async function handlePayment() {
    setMessage(null);

    if (!keyId) {
      setMessage("Payment key is not configured. Please contact the site owner.");
      return;
    }

    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) {
      setMessage("Enter a valid payment amount in rupees.");
      return;
    }

    const paise = Math.round(value * 100);
    if (paise < 100) {
      setMessage("Minimum payment amount is ₹1.");
      return;
    }

    if (!scriptLoaded || !window.Razorpay) {
      setMessage("Payment script is still loading. Please wait a moment.");
      return;
    }

    setLoading(true);

    try {
      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: paise, currency: "INR", receipt: `receipt_${Date.now()}` }),
      });

      if (!orderResponse.ok) {
        const errorBody = await orderResponse.json();
        throw new Error(errorBody?.error || "Unable to create payment order.");
      }

      const orderData = await orderResponse.json();

      const options = {
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: "Mayank Digital Labs",
        description: "Secure online payment via Razorpay",
        image: "/icon.svg",
        handler: async (response: any) => {
          if (!response?.razorpay_payment_id || !response?.razorpay_order_id || !response?.razorpay_signature) {
            setMessage("Payment could not be verified. Please try again.");
            setLoading(false);
            return;
          }

          const verifyResponse = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });

          if (!verifyResponse.ok) {
            const errorBody = await verifyResponse.json();
            throw new Error(errorBody?.error || "Payment verification failed.");
          }

          setMessage("Payment successful! Your transaction is verified.");
          setLoading(false);
        },
        modal: {
          ondismiss: () => {
            setMessage("Payment was cancelled. You can try again.");
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (failure: any) => {
        setMessage(failure?.error?.description || "Payment failed. Please try again.");
        setLoading(false);
      });
      rzp.open();
    } catch (error: any) {
      setMessage(error?.message || "Unable to start payment.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">Secure Razorpay Checkout</h2>
        <p className="text-sm text-slate-600">
          Use Razorpay standard checkout or visit <a href="https://razorpay.me/@mayankdigitallabs" target="_blank" rel="noreferrer" className="text-brand-600 underline">razorpay.me/@mayankdigitallabs</a>.
        </p>
      </div>

      <label className="block text-sm font-medium text-slate-700">
        Payment amount (INR)
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(event) => setAmount(Number(event.target.value))}
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500"
        />
      </label>

      <button
        type="button"
        onClick={handlePayment}
        disabled={loading}
        className="inline-flex min-h-[3rem] w-full items-center justify-center rounded-2xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading ? "Opening checkout..." : "Pay with Razorpay"}
      </button>

      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
    </div>
  );
}
