import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { getUserFromSession } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const session = await getUserFromSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    
    let query = session.role === 'admin' ? {} : { user: session.id };
    
    const orders = await Order.find(query).populate('user', 'name email').sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getUserFromSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const { items, shippingAddress } = await req.json();

    let totalAmount = 0;
    for (let item of items) {
      const product = await Product.findById(item.productId);
      if (!product || product.stock < item.quantity) {
        return NextResponse.json({ error: `Product ${item.name || item.productId} is out of stock` }, { status: 400 });
      }
      product.stock -= item.quantity;
      await product.save();
      totalAmount += product.price * item.quantity;
      item.price = product.price; // ensures correct price
    }

    const order = await Order.create({
      user: session.id,
      items,
      totalAmount,
      shippingAddress,
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
