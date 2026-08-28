import { NextRequest, NextResponse } from "next/server";
import { LemonSqueezyPaymentProvider } from "@/lib/payments/lemonsqueezy";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("X-Signature") || req.headers.get("x-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing X-Signature header" },
        { status: 400 }
      );
    }

    const lemonProvider = new LemonSqueezyPaymentProvider();
    const result = await lemonProvider.handleWebhookEvent(rawBody, signature);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("❌ Lemon Squeezy Webhook Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "Webhook processing failed" },
      { status: 400 }
    );
  }
}
