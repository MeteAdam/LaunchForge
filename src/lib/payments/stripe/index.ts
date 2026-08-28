import Stripe from "stripe";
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

export const stripe = env.STRIPE_SECRET_KEY
  ? new Stripe(env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20",
      typescript: true,
    })
  : (null as unknown as Stripe);

export class StripePaymentProvider implements PaymentProvider {
  name = BillingProvider.STRIPE;

  async createCheckoutSession({
    teamId,
    userId,
    userEmail,
    priceId,
    planTier,
    returnUrl,
  }: CreateCheckoutSessionParams): Promise<{ url: string | null }> {
    if (!stripe) throw new Error("Stripe secret key is not configured");

    const team = await prisma.team.findUnique({
      where: { id: teamId },
    });

    if (!team) throw new Error("Team workspace not found");

    let customerId = team.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: userEmail,
        metadata: {
          teamId,
          userId,
        },
      });
      customerId = customer.id;

      await prisma.team.update({
        where: { id: teamId },
        data: { stripeCustomerId: customerId },
      });
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      subscription_data: {
        metadata: {
          teamId,
          planTier,
        },
      },
      metadata: {
        teamId,
        userId,
        planTier,
      },
      success_url: `${returnUrl}?session_id={CHECKOUT_SESSION_ID}&success=true`,
      cancel_url: `${returnUrl}?canceled=true`,
    });

    return { url: session.url };
  }

  async createCustomerPortalSession({
    customerId,
    returnUrl,
  }: CreateCustomerPortalParams): Promise<{ url: string | null }> {
    if (!stripe) throw new Error("Stripe secret key is not configured");

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });

    return { url: session.url };
  }

  async handleWebhookEvent(rawBody: string, signature: string): Promise<WebhookResult> {
    if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
      throw new Error("Stripe webhook secret or client not configured");
    }

    // 1. Signature Verification
    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      env.STRIPE_WEBHOOK_SECRET
    );

    const eventId = event.id;
    const eventType = event.type;

    // 2. Idempotency Check
    const existingEvent = await prisma.webhookEvent.findUnique({
      where: {
        provider_eventId: {
          provider: "stripe",
          eventId,
        },
      },
    });

    if (existingEvent) {
      return {
        received: true,
        event: eventType,
        handled: true,
        message: "Event already processed (idempotency guard)",
      };
    }

    // 3. Process Events
    switch (eventType) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const teamId = session.metadata?.teamId;
        const planTier = (session.metadata?.planTier as "PRO" | "TEAM") || "PRO";
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string;

        if (teamId && subscriptionId) {
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);

          await prisma.$transaction(async (tx) => {
            // Upsert Subscription
            await tx.subscription.upsert({
              where: { teamId },
              update: {
                provider: BillingProvider.STRIPE,
                customerId,
                subscriptionId,
                priceId: subscription.items.data[0]?.price.id || "",
                planTier,
                status: SubscriptionStatus.ACTIVE,
                currentPeriodStart: new Date(subscription.current_period_start * 1000),
                currentPeriodEnd: new Date(subscription.current_period_end * 1000),
                cancelAtPeriodEnd: subscription.cancel_at_period_end,
              },
              create: {
                teamId,
                provider: BillingProvider.STRIPE,
                customerId,
                subscriptionId,
                priceId: subscription.items.data[0]?.price.id || "",
                planTier,
                status: SubscriptionStatus.ACTIVE,
                currentPeriodStart: new Date(subscription.current_period_start * 1000),
                currentPeriodEnd: new Date(subscription.current_period_end * 1000),
                cancelAtPeriodEnd: subscription.cancel_at_period_end,
              },
            });

            // Grant Token Allowance
            const tokenAllowance = PRICING_PLANS[planTier]?.tokenAllowance || 1000000;
            await tx.creditBalance.upsert({
              where: { teamId },
              update: { amount: { increment: tokenAllowance } },
              create: { teamId, amount: tokenAllowance },
            });

            // Record Credit Log
            await tx.creditTransaction.create({
              data: {
                teamId,
                amount: tokenAllowance,
                type: CreditTransactionType.MONTHLY_ALLOWANCE,
                model: "system",
                metadata: {
                  provider: "stripe",
                  eventId,
                  planTier,
                },
              },
            });
          });
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const teamId = subscription.metadata?.teamId;

        if (teamId) {
          const statusMap: Record<string, SubscriptionStatus> = {
            active: SubscriptionStatus.ACTIVE,
            trialing: SubscriptionStatus.TRIALING,
            past_due: SubscriptionStatus.PAST_DUE,
            canceled: SubscriptionStatus.CANCELED,
            unpaid: SubscriptionStatus.UNPAID,
            incomplete: SubscriptionStatus.INCOMPLETE,
          };

          await prisma.subscription.updateMany({
            where: { subscriptionId: subscription.id },
            data: {
              status: statusMap[subscription.status] || SubscriptionStatus.ACTIVE,
              currentPeriodStart: new Date(subscription.current_period_start * 1000),
              currentPeriodEnd: new Date(subscription.current_period_end * 1000),
              cancelAtPeriodEnd: subscription.cancel_at_period_end,
              priceId: subscription.items.data[0]?.price.id,
            },
          });
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;

        await prisma.subscription.updateMany({
          where: { subscriptionId: subscription.id },
          data: {
            status: SubscriptionStatus.CANCELED,
            planTier: "FREE",
          },
        });
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        if (invoice.subscription) {
          await prisma.subscription.updateMany({
            where: { subscriptionId: invoice.subscription as string },
            data: { status: SubscriptionStatus.PAST_DUE },
          });
        }
        break;
      }
    }

    // 4. Record Processed Event in Idempotency Ledger
    await prisma.webhookEvent.create({
      data: {
        provider: "stripe",
        eventId,
        eventType,
      },
    });

    return {
      received: true,
      event: eventType,
      handled: true,
    };
  }
}
