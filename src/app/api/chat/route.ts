import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const text = message.toLowerCase();

    let aiResponse = "I can help you with orders, payment, delivery, and product specifications. Could you provide a bit more detail?";

    if (text.includes('order') || text.includes('track')) {
      aiResponse = "To track or view your past orders, please log in and click on the 'Orders' tab in the top navigation bar. If your order was just placed, it will be marked as 'pending'.";
    } else if (text.includes('payment') || text.includes('pay') || text.includes('card') || text.includes('stripe')) {
      aiResponse = "We use a highly secure Stripe payment pipeline. We accept all major cards. Note: Since we are running in Developer Mode without API keys, your checkouts will route through our simulated safe gateway.";
    } else if (text.includes('delivery') || text.includes('shipping') || text.includes('arrive') || text.includes('time')) {
      aiResponse = "Delivery is permanently fast and FREE on our platform! Standard delivery takes about 3-5 business days. We will update the status on your Orders page once shipped.";
    } else if (text.includes('quality') || text.includes('spec') || text.includes('detail') || text.includes('warranty')) {
      aiResponse = "Our Premium Store collections (Electronics, Home, Fashion) undergo strict factory QA and hold standard 1-year warranties. Our Mega Mart items are sourced fresh every morning for ultimate quality guarantees!";
    } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      aiResponse = "Hello! I am the Skillinfy AI Assistant. How can I streamline your shopping experience today? I can answer questions on orders, shipping, and payments!";
    } else if (text.includes('return') || text.includes('refund')) {
      aiResponse = "We offer a 30-day no-questions-asked return policy on all Premium collections. Daily life items from Mega Mart cannot be returned due to freshness constraints unless damaged upon delivery.";
    }

    // Simulate AI synthesis calculation delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({ reply: aiResponse });
  } catch (error) {
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
