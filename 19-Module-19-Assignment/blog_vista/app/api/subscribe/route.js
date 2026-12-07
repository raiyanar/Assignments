import connectDB from "../../../lib/db";
import Subscription from "../../../models/Subscription";

export async function POST(request) {
  try {
    await connectDB();
    const { email } = await request.json();

    if (!email) {
      return Response.json({ message: "Email is required" }, { status: 400 });
    }

    const existing = await Subscription.findOne({ email });
    if (existing) {
      return Response.json({ message: "Already subscribed" }, { status: 400 });
    }

    await Subscription.create({ email });
    return Response.json({ message: "Subscribed successfully" }, { status: 201 });
  } catch (error) {
    return Response.json({ message: "Subscription failed", error: error.message }, { status: 500 });
  }
}
