import { NextRequest, NextResponse } from "next/server";
import { fetchAndConcatenate } from "@/lib/llms-txt";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const url = path.join("/");

    if (!url) {
      return NextResponse.json({ error: "No URL provided" }, { status: 400 });
    }

    const content = await fetchAndConcatenate(url);
    return new NextResponse(content, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition": 'inline; filename="llms-full.md"',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return new NextResponse(`Error: ${message}`, { status: 500 });
  }
}
