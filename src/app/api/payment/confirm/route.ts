import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Order from '@/models/Order';
import { getUserFromSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = await getUserFromSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { orderId } = await req.json();
    await dbConnect();
    const order = await Order.findById(orderId);

    if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    if (order.user.toString() !== session.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

    if (order.status === 'pending') {
      order.status = 'paid';
      await order.save();
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
