import Razorpay from "razorpay";
import { NextRequest, NextResponse } from "next/server";

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

export async function POST(req: NextRequest) {
  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Razorpay API credentials are not configured on the server." },
      { status: 500 }
    );
  }

  const body = await req.json();
  const amount = Number(body.amount ?? 0);
  const currency = String(body.currency ?? "INR").toUpperCase();
  const receipt = String(body.receipt ?? `receipt_${Date.now()}`).trim();

  if (!Number.isFinite(amount) || amount < 100) {
    return NextResponse.json(
      { error: "Amount must be a number and at least 100 paise." },
      { status: 400 }
    );
  }

  if (!receipt) {
    return NextResponse.json(
      { error: "Receipt id is required." },
      { status: 400 }
    );
  }

  try {
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = (await razorpay.orders.create({
      amount,
      currency,
      receipt,
      payment_capture: true,
    })) as unknown as { id: string; amount: number; currency: string };

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error("[Razorpay Create Order]", error);

    if (error?.statusCode === 401) {
      return NextResponse.json(
        { error: "Razorpay authentication failed." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "Unable to create Razorpay order. Please try again later." },
      { status: 500 }
    );
  }
}
