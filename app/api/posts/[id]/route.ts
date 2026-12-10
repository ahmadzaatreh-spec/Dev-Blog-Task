import { NextResponse } from "next/server";
import { posts } from "@/lib/mock-data";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  const post = posts.find(
    post => post.id === Number(id)
  );

  if (!post) {
    return NextResponse.json(
      { message: "Post not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(post);
}