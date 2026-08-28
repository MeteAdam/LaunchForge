import crypto from "node:crypto";
import { env } from "../../../../env.mjs";
import prisma from "@/lib/db";
import {
  PaymentProvider,
  CreateCheckoutSessionParams,
  CreateCustomerPortalParams,
  WebhookResult,
  PRICING_PLANS,
} from "../types";
import {
  BillingProvider,
  SubscriptionStatus,
  CreditTransactionType,
} from "@prisma/client";

export class LemonSqueezyPaymentProvider implements PaymentProvider {
  name = BillingProvider.LEMONSQUEEZY;

  async createCheckoutSession({
    teamId,
    userId,
    userEmail,
    priceId,
    planTier,
    returnUrl,
  }: CreateCheckoutSessionParams): Promise<{ url: string | null }> {
    if (!env.LEMONSQUEEZY_API_KEY || !env.LEMONSQUEEZY_STORE_ID) {
      throw new Error("Lemon Squeezy API Key or Store ID is not configured");
    }

    const response = await fetch("https://api.lemonsqueezy.com/v1/checkouts", {
      method: "POST",
      headers: {
        Accept: "application/vnd.api+json",
        "Content-Type": "application/vnd.api+json",
        Authorization: `Bearer ${env.LEMONSQUEEZY_API_KEY}`,
      },
      body: JSON.stringify({
        data: {
          type: "checkouts",
          attributes: {
            checkout_data: {
              email: userEmail,
              custom: {
                team_id: teamId,
                user_id: userId,
                plan_tier: planTier,
              },
            },
            product_options: {
              redirect_url: returnUrl,
            },
          },
          relationships: {
            store: {
              data: {
                type: "stores",
                id: env.LEMONSQUEEZY_STORE_ID,
              },
            },
            variant: {
              data: {
                type: "variants",
                id: priceId,
              },
            },
          },
        },
      }),
    });

    const data = await response.json();
    const checkoutUrl = data?.data?.attributes?.url || null;

    return { url: checkoutUrl };
  }

  async createCustomerPortalSession({
    customerId,
  }: CreateCustomerPortalParams): Promise<{ url: string | null }> {
    // Lemon Squeezy portal URL is directly generated from customer ID or hosted billing portal
    return {
      url: `https://app.lemonsqueezy.com/my-orders`,
    };
  }

  async handleWebhookEvent(rawBody: string, signature: string): Promise<WebhookResult> {
    if (!env.LEMONSQUEEZY_WEBHOOK_SECRET) {
      throw new Error("Lemon Squeezy webhook secret is not configured");
    }

    // 1. Signature Verification with crypto.timingSafeEqual
    const hmac = crypto
      .createHmac("sha256", env.LEMONSQUEEZY_WEBHOOK_SECRET)
      .update(rawBody)
      .digest("hex");

    const isValid =
      signature.length === hmac.length &&
      crypto.timingSafeEqual(Buffer.from(hmac, "hex"), Buffer.from(signature, "hex"));

    if (!isValid) {
      throw new Error("Invalid Lemon Squeezy signature");
    }

    const payload = JSON.parse(rawBody);
    const eventName = payload.meta.event_name;
    const eventId = payload.meta.custom_data?.event_id || `${eventName}_${payload.data?.id}_${Date.now()}`;

    // 2. Idempotency Check
    const existingEvent = await prisma.webhookEvent.findUnique({
      where: {
        provider_eventId: {
          provider: "lemonsqueezy",
          eventId,
        },
      },
    });

    if (existingEvent) {
      return {
        received: true,
        event: eventName,
        handled: true,
        message: "Event already processed",
      };
    }

    // 3. Process Events
    switch (eventName) {
      case "subscription_created": {
        const customData = payload.meta.custom_data;
        const teamId = customData?.team_id;
        const planTier = (customData?.plan_tier as "PRO" | "TEAM") || "PRO";
        const subscriptionData = payload.data.attributes;
        const subscriptionId = String(payload.data.id);
        const customerId = String(subscriptionData.customer_id);

        if (teamId) {
          await prisma.$transaction(async (tx) => {
            await tx.subscription.upsert({
              where: { teamId },
              update: {
                provider: BillingProvider.LEMONSQUEEZY,
                customerId,
                subscriptionId,
                priceId: String(subscriptionData.variant_id),
                planTier,
                status: SubscriptionStatus.ACTIVE,
                currentPeriodStart: new Date(subscriptionData.created_at),
                currentPeriodEnd: new Date(subscriptionData.renews_at),
                cancelAtPeriodEnd: subscriptionData.cancelled,
              },
              create: {
                teamId,
                provider: BillingProvider.LEMONSQUEEZY,
                customerId,
                subscriptionId,
                priceId: String(subscriptionData.variant_id),
                planTier,
                status: SubscriptionStatus.ACTIVE,
                currentPeriodStart: new Date(subscriptionData.created_at),
                currentPeriodEnd: new Date(subscriptionData.renews_at),
                cancelAtPeriodEnd: subscriptionData.cancelled,
              },
            });

            const tokenAllowance = PRICING_PLANS[planTier]?.tokenAllowance || 1000000;
            await tx.creditBalance.upsert({
              where: { teamId },
              update: { amount: { increment: tokenAllowance } },
              create: { teamId, amount: tokenAllowance },
            });

            await tx.creditTransaction.create({
              data: {
                teamId,
                amount: tokenAllowance,
                type: CreditTransactionType.MONTHLY_ALLOWANCE,
                model: "system",
                metadata: {
                  provider: "lemonsqueezy",
                  eventId,
                  planTier,
                },
              },
            });
          });
        }
        break;
      }

      case "subscription_updated": {
        const subscriptionId = String(payload.data.id);
        const subscriptionData = payload.data.attributes;

        await prisma.subscription.updateMany({
          where: { subscriptionId },
          data: {
            status: subscriptionData.status === "active" ? SubscriptionStatus.ACTIVE : SubscriptionStatus.PAST_DUE,
            currentPeriodEnd: new Date(subscriptionData.renews_at),
            cancelAtPeriodEnd: subscriptionData.cancelled,
          },
        });
        break;
      }

      case "subscription_cancelled": {
        const subscriptionId = String(payload.data.id);

        await prisma.subscription.updateMany({
          where: { subscriptionId },
          data: {
            status: SubscriptionStatus.CANCELED,
            planTier: "FREE",
          },
        });
        break;
      }
    }

    // 4. Save to Idempotency Ledger
    await prisma.webhookEvent.create({
      data: {
        provider: "lemonsqueezy",
        eventId,
        eventType: eventName,
      },
    });

    return {
      received: true,
      event: eventName,
      handled: true,
    };
  }
}
