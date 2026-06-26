import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/app/lib/mongodb";
import { invalidateCache } from "@/app/lib/redis";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (process.env.NODE_ENV !== "development") {
      return NextResponse.json(
        { error: "Image upload is only allowed in development mode." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { imageBase64 } = body;

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json(
        { error: "Invalid image payload. Expected base64 string." },
        { status: 400 }
      );
    }

    // Ensure it is a valid base64 image string or data URI
    if (!imageBase64.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Invalid image format. Expected a base64 Data URI (data:image/...)." },
        { status: 400 }
      );
    }

    const db = await getDb();
    
    // Check if the machine exists
    const machine = await db.collection("machines").findOne({ id });
    if (!machine) {
      return NextResponse.json(
        { error: "Machine not found" },
        { status: 404 }
      );
    }

    // Add to galleryUrls array, and if no primary imageUrl exists, set this as primary
    const updateObj: any = {
      $push: { galleryUrls: imageBase64 }
    };
    if (!machine.imageUrl) {
      updateObj.$set = { imageUrl: imageBase64 };
    }

    await db.collection("machines").updateOne({ id }, updateObj);

    await invalidateCache(`machine:${id}`);
    await invalidateCache("machines:all");

    return NextResponse.json({
      success: true,
      message: "Image uploaded and associated with machine successfully.",
      imageUrl: imageBase64
    });
  } catch (error) {
    console.error("Failed to upload image:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (process.env.NODE_ENV !== "development") {
      return NextResponse.json(
        { error: "Setting primary image is only allowed in development mode." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { imageUrl } = body;

    if (!imageUrl || typeof imageUrl !== "string") {
      return NextResponse.json(
        { error: "Invalid primary image URL payload." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const machine = await db.collection("machines").findOne({ id });
    if (!machine) {
      return NextResponse.json(
        { error: "Machine not found" },
        { status: 404 }
      );
    }

    // Update primary imageUrl
    await db.collection("machines").updateOne(
      { id },
      {
        $set: { imageUrl }
      }
    );

    await invalidateCache(`machine:${id}`);
    await invalidateCache("machines:all");

    return NextResponse.json({
      success: true,
      message: "Primary image updated successfully.",
      imageUrl
    });
  } catch (error) {
    console.error("Failed to set primary image:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (process.env.NODE_ENV !== "development") {
      return NextResponse.json(
        { error: "Image deletion is only allowed in development mode." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { imageUrl } = body;

    if (!imageUrl || typeof imageUrl !== "string") {
      return NextResponse.json(
        { error: "Invalid image URL payload." },
        { status: 400 }
      );
    }

    const db = await getDb();
    
    // Check if the machine exists
    const machine = await db.collection("machines").findOne({ id });
    if (!machine) {
      return NextResponse.json(
        { error: "Machine not found" },
        { status: 404 }
      );
    }

    // Remove from galleryUrls array
    await db.collection("machines").updateOne(
      { id },
      {
        $pull: { galleryUrls: imageUrl } as any
      }
    );

    // Fetch the updated machine to see remaining galleryUrls
    const updatedMachine = await db.collection("machines").findOne({ id });
    if (updatedMachine && updatedMachine.imageUrl === imageUrl) {
      const remainingUrls = updatedMachine.galleryUrls || [];
      const newPrimaryUrl = remainingUrls.length > 0 ? remainingUrls[0] : "";
      await db.collection("machines").updateOne(
        { id },
        {
          $set: { imageUrl: newPrimaryUrl }
        }
      );
    }

    await invalidateCache(`machine:${id}`);
    await invalidateCache("machines:all");

    return NextResponse.json({
      success: true,
      message: "Image deleted successfully."
    });
  } catch (error) {
    console.error("Failed to delete image:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

