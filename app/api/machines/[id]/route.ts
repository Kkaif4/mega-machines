import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/app/lib/mongodb";
import { getCached } from "@/app/lib/redis";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const machine = await getCached(`machine:${id}`, async () => {
      const db = await getDb();
      return await db.collection("machines").findOne({ id });
    });

    if (!machine) {
      return NextResponse.json(
        { error: "Machine not found" },
        { status: 404 }
      );
    }

    // Sanitize MongoDB document _id
    const { _id, ...rest } = machine;
    return NextResponse.json(rest);
  } catch (error) {
    console.error("Failed to fetch machine:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
