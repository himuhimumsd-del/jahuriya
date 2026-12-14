/**
 * Cloudflare Pages Function: POST /api/create-order
 * Scaffolding for Cashfree / Razorpay automated checkout once merchant KYC is approved.
 */
export async function onRequestPost(context) {
  const hasRazorpay = !!(context.env && context.env.RAZORPAY_KEY_ID && context.env.RAZORPAY_KEY_SECRET);
  const hasCashfree = !!(context.env && context.env.CASHFREE_APP_ID && context.env.CASHFREE_SECRET_KEY);

  if (!hasRazorpay && !hasCashfree) {
    return new Response(
      JSON.stringify({
        ok: false,
        mode: 'upi_direct',
        error: 'Automated Payment Gateway keys not configured yet. Use Direct UPI UTR flow.'
      }),
      { status: 501, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return new Response(
    JSON.stringify({ ok: true, provider: hasRazorpay ? 'razorpay' : 'cashfree' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
