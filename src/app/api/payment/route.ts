import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getUserFromSession } from '@/lib/auth';
import dbConnect from '@/lib/mongoose';
import Order from '@/models/Order';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_simulated', { apiVersion: '2025-02-24' as any });

export async function POST(req: Request) {
  try {
    const session = await getUserFromSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { orderId } = await req.json();
    await dbConnect();
    const order = await Order.findById(orderId).populate('items.productId');

    if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    if (order.user.toString() !== session.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

    const domain = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ url: `/payment/simulated?orderId=${order._id}` });
    }

    const lineItems = order.items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.productId?.name || `Product ID: ${item.productId}`,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${domain}/payment/success?order_id=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/checkout`,
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
