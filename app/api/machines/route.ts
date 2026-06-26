import { NextResponse } from "next/server";
import { getDb } from "@/app/lib/mongodb";
import { getCached } from "@/app/lib/redis";

export async function GET() {
  try {
    const sanitized = await getCached("machines:all", async () => {
      const db = await getDb();
      const machines = await db.collection("machines").find({}).toArray();

      // Sanitize MongoDB document _id
      return machines.map((m) => {
        const { _id, ...rest } = m;
        return rest;
      });
    });

    return NextResponse.json(sanitized);
  } catch (error) {
    console.error("Failed to fetch machines:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
