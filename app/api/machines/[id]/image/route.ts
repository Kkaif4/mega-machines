import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/app/lib/mongodb";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const index = parseInt(searchParams.get("index") || "0", 10);

    const db = await getDb();

    // Query the collection containing the image binaries
    const doc = await db
      .collection("machineimagecollections")
      .findOne({ machineId: id });

    if (!doc || !doc.images || !doc.images[index]) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    const image = doc.images[index];
    const binaryData = image.binaryData;

    let buffer: Buffer;
    if (Buffer.isBuffer(binaryData)) {
      buffer = binaryData;
    } else if (binaryData.buffer) {
      buffer = Buffer.from(binaryData.buffer);
    } else if (binaryData.read) {
      buffer = binaryData.read(0, binaryData.length());
    } else {
      buffer = Buffer.from(binaryData);
    }

    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": image.contentType || "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("Failed to fetch machine image:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
