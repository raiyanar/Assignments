import connectDB from "../../../lib/db";
import { protect } from "../../../lib/auth";
import Blog from "../../../models/Blog";

export async function GET(request) {
  await connectDB();
  const blogs = await Blog.find();
  return Response.json(blogs, { status: 200 });
}

export const POST = protect(async (request) => {
  await connectDB();
  const body = await request.json();
  const blog = await Blog.create(body);
  return Response.json(blog, { status: 201 });
});
