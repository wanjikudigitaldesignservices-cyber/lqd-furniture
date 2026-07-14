import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

serve(async (req) => {
  // Webhooks are usually POST
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  try {
    // IntaSend webhook payload
    const body = await req.json()
    const { state, api_ref, invoice_id } = body

    // We only care about successful payments
    if (state !== 'COMPLETED') {
      return new Response('Ignored', { status: 200 })
    }

    // Verify webhook signature (optional but recommended in prod)
    // const signature = req.headers.get('X-IntaSend-Signature')
    // Verify signature logic...

    // We need service_role key to bypass RLS since this is a server-to-server call
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Update the order status in Supabase
    // `api_ref` was set to the order ID in the checkout-initiate function
    const { error: updateError } = await supabaseAdmin
      .from('orders')
      .update({ 
        status: 'paid',
        updated_at: new Date().toISOString()
      })
      .eq('id', api_ref)

    if (updateError) throw updateError

    // TODO: Trigger transactional email (e.g. Resend) for order confirmation here

    return new Response(JSON.stringify({ received: true }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error: any) {
    console.error('Webhook error:', error.message)
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
