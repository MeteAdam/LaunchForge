import { env } from "../../../env.mjs";
import { PaymentProvider } from "./types";
import { StripePaymentProvider } from "./stripe";
import { LemonSqueezyPaymentProvider } from "./lemonsqueezy";

let activePaymentProvider: PaymentProvider | null = null;

export function getPaymentProvider(): PaymentProvider {
  if (activePaymentProvider) return activePaymentProvider;

  const providerType = env.PAYMENT_PROVIDER;

  if (providerType === "lemonsqueezy") {
    activePaymentProvider = new LemonSqueezyPaymentProvider();
  } else {
    activePaymentProvider = new StripePaymentProvider();
  }

  return activePaymentProvider;
}

export * from "./types";
export * from "./stripe";
export * from "./lemonsqueezy";
