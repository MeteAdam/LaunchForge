import { NextRequest, NextResponse } from "next/server";
import { StripePaymentProvider } from "@/lib/payments/stripe";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    const stripeProvider = new StripePaymentProvider();
    const result = await stripeProvider.handleWebhookEvent(rawBody, signature);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("❌ Stripe Webhook Error:", error.message || error);
    return NextResponse.json(
      { error: error.message || "Webhook processing failed" },
      { status: 400 }
    );
  }
}
