import { NextResponse } from "next/server";
import { stripe } from "../../../../lib/stripe";
import { supabaseServer } from "../../../../lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "Missing userId" },
        { status: 400 }
      );
    }

    // 1) Profil inkl. stripe_subscription_id laden
    const { data: profile, error: profileError } = await supabaseServer
      .from("profiles")
      .select("stripe_subscription_id, subscription_status")
      .eq("id", userId)
      .single();

    if (profileError || !profile) {
      console.error("Profile error:", profileError);
      return NextResponse.json(
        { error: "Profil nicht gefunden." },
        { status: 404 }
      );
    }

    if (!profile.stripe_subscription_id) {
      return NextResponse.json(
        { error: "Kein aktives Abo gefunden." },
        { status: 400 }
      );
    }

    // 2) Abo in Stripe auf "cancel_at_period_end" setzen
    await stripe.subscriptions.update(profile.stripe_subscription_id, {
      cancel_at_period_end: true,
    });

    // 3) Status in Supabase anpassen
    const { error: updateError } = await supabaseServer
      .from("profiles")
      .update({
        subscription_status: "cancel_at_period_end",
      })
      .eq("id", userId);

    if (updateError) {
      console.error("Supabase update error:", updateError);
      return NextResponse.json(
        { error: "Konnte Abo-Status nicht aktualisieren." },
        { status: 500 }
      );
    }

    // current_period_end schicken wir vorerst nicht zurück
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("Cancel error:", e);
    return NextResponse.json(
      { error: e?.message ?? "Interner Fehler bei der Kündigung." },
      { status: 500 }
    );
  }
}
