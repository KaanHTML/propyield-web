import { NextResponse } from "next/server";
import { stripe } from "../../../../lib/stripe";
import { supabaseServer } from "../../../../lib/supabaseServer";

const monthlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY;
const quarterlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_QUARTERLY;
const yearlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_YEARLY;

export async function POST(req: Request) {
  try {
    const { sessionId, userId } = await req.json();

    if (!sessionId || !userId) {
      return NextResponse.json(
        { error: "Missing sessionId or userId" },
        { status: 400 }
      );
    }

    // 1) Stripe-Checkout-Session laden
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    const subscriptionId = session.subscription as string | null;
    const customerId = session.customer as string | null;

    if (!subscriptionId || !customerId) {
      return NextResponse.json(
        { error: "Missing subscription or customer on session" },
        { status: 400 }
      );
    }

    // 2) Subscription aus Stripe holen, um den Preis/Plan zu erkennen
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);

    const priceId =
      subscription.items?.data?.[0]?.price?.id ??
      (subscription.items?.data?.[0]?.plan as any)?.id ??
      null;

    let subscription_plan: string | null = null;
    if (priceId && monthlyPriceId && priceId === monthlyPriceId) {
      subscription_plan = "monthly";
    } else if (priceId && quarterlyPriceId && priceId === quarterlyPriceId) {
      subscription_plan = "quarterly";
    } else if (priceId && yearlyPriceId && priceId === yearlyPriceId) {
      subscription_plan = "yearly";
    }

    // 3) Supabase-Profil updaten
    const { error: updateError } = await supabaseServer
      .from("profiles")
      .update({
        stripe_subscription_id: subscriptionId,
        stripe_customer_id: customerId,
        subscription_status: "active",
        subscription_plan,     // 👈 hier speichern wir den Plan
        analysis_count: 0,     // free quota reset
      })
      .eq("id", userId);

    if (updateError) {
      console.error("Supabase update error:", updateError);
      return NextResponse.json(
        { error: "Failed to update user profile" },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("Billing confirm error:", e);
    return NextResponse.json(
      { error: e?.message ?? "Billing confirm error" },
      { status: 500 }
    );
  }
}
