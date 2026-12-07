import connectDB from "../../../../lib/db";
import User from "../../../../models/User";

export async function POST(request) {
  try {
    await connectDB();
    const { username, email, password } = await request.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json({ message: "Email already registered" }, { status: 400 });
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    return Response.json({ message: "User created successfully" }, { status: 201 });
  } catch (error) {
    return Response.json({ message: "Signup failed", error: error.message }, { status: 500 });
  }
}
