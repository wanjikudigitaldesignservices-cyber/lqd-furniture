import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    )

    // Get request payload
    const { items, address, deliveryMethod, total } = await req.json()

    // 1. Create order record in Supabase in "pending" status
    const { data: order, error: orderError } = await supabaseClient
      .from('orders')
      .insert({
        user_id: (await supabaseClient.auth.getUser()).data.user?.id || null, // Allow guest checkout if needed
        total_amount: total,
        status: 'pending',
        shipping_address: address,
      })
      .select()
      .single()

    if (orderError) throw orderError

    // 2. Prepare payload for IntaSend
    const intasendPayload = {
      public_key: Deno.env.get('INTASEND_PUBLIC_KEY'),
      amount: total,
      currency: 'KES',
      email: address.email,
      first_name: address.firstName,
      last_name: address.lastName,
      host: Deno.env.get('FRONTEND_URL'), // e.g. https://lqdfurniture.com
      redirect_url: `${Deno.env.get('FRONTEND_URL')}/checkout/confirmation/${order.id}`,
      api_ref: order.id, // We'll use this to match the webhook
    }

    // 3. Initiate Checkout with IntaSend API
    /* 
    const intasendRes = await fetch('https://payment.intasend.com/api/v1/checkout/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(intasendPayload)
    })
    const intasendData = await intasendRes.json()
    */

    // MOCK RESPONSE FOR PHASE 3
    const mockCheckoutUrl = `${intasendPayload.host}/checkout/confirmation/${order.id}`

    return new Response(
      JSON.stringify({ url: mockCheckoutUrl }), // In production, this is intasendData.url
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
