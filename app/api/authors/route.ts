import { NextResponse } from "next/server";
import { authors } from "@/lib/mock-data";

export function GET() {
  return NextResponse.json(authors);
}