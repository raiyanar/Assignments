import jwt from "jsonwebtoken";

export function protect(handler) {
  return async function (request, { params }) {
    if (request.method === "GET") {
      return await handler(request, { params });
    }

    try {
      const cookie = request.headers.get("cookie") || "";
      const token = cookie
        .split("; ")
        .find((row) => row.startsWith("token="))
        ?.split("=")[1];

      if (!token) {
        return Response.json({ message: "Not authorized, no token" }, { status: 401 });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      request.userId = decoded.userId;

      return await handler(request, { params });
    } catch (error) {
      return Response.json({ message: "Not authorized, token failed" }, { status: 401 });
    }
  };
}
