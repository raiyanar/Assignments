import connectDB from "../../../../lib/db";
import { protect } from "../../../../lib/auth";
import Blog from "../../../../models/Blog";

export async function GET(request, { params }) {
  await connectDB();
  const blog = await Blog.findById(params.id);
  if (!blog) return Response.json({ message: "Not Found" }, { status: 404 });
  return Response.json(blog);
}

export const PUT = protect(async (request, { params }) => {
  await connectDB();
  const body = await request.json();
  const blog = await Blog.findById(params.id);
  if (!blog) return Response.json({ message: "Not Found" }, { status: 404 });
  if (blog.author.toString() !== request.userId) {
    return Response.json({ message: "Not authorized" }, { status: 403 });
  }
  const updated = await Blog.findByIdAndUpdate(params.id, body, { new: true });
  return Response.json(updated);
});

export const DELETE = protect(async (request, { params }) => {
  await connectDB();
  const blog = await Blog.findById(params.id);
  if (!blog) return Response.json({ message: "Not Found" }, { status: 404 });
  if (blog.author.toString() !== request.userId) {
    return Response.json({ message: "Not authorized" }, { status: 403 });
  }
  await Blog.findByIdAndDelete(params.id);
  return Response.json({ message: "Deleted" });
});
