import connectDB from "../../../../lib/db";
import Blog from "../../../../models/Blog";

export async function GET(request) {
  await connectDB();

  const { searchParams } = new URL(request.url);

  const q = searchParams.get("q");

  if (!q) {
    return Response.json({ message: "Search query is required" }, { status: 400 });
  }

  const blogs = await Blog.find({
    $or: [{ title: { $regex: q, $options: "i" } }, { content: { $regex: q, $options: "i" } }],
  });

  return Response.json(blogs);
}
