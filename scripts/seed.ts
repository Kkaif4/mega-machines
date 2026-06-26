import { MongoClient } from "mongodb";
import { machines as initialMachines } from "../app/data/machines";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("Error: MONGODB_URI environment variable is not defined.");
    process.exit(1);
  }

  console.log("Connecting to MongoDB...");
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db();
    const collection = db.collection("machines");

    console.log("Cleaning up invalid records...");
    // 1. Delete machines that are no longer in static list
    const validIds = initialMachines.map((m) => m.id);
    const deleteInvalidRes = await collection.deleteMany({
      id: { $nin: validIds },
    });
    console.log(
      `Deleted ${deleteInvalidRes.deletedCount} invalid/obsolete machines.`,
    );

    console.log("Deduplicating machines...");
    // 2. Remove duplicates (keep the first, delete rest)
    const cursor = collection.aggregate([
      {
        $group: {
          _id: "$id",
          count: { $sum: 1 },
          ids: { $push: "$_id" },
        },
      },
      {
        $match: {
          count: { $gt: 1 },
        },
      },
    ]);
    const duplicates = await cursor.toArray();
    let deletedDuplicatesCount = 0;
    for (const dup of duplicates) {
      const [, ...deleteIds] = dup.ids;
      const res = await collection.deleteMany({ _id: { $in: deleteIds } });
      deletedDuplicatesCount += res.deletedCount;
    }
    console.log(`Deleted ${deletedDuplicatesCount} duplicate entries.`);

    console.log("Synchronizing data...");
    // 3. Auto-seeding routine
    let insertedCount = 0;
    let updatedCount = 0;

    for (const machine of initialMachines) {
      const existing = await collection.findOne({ id: machine.id });
      if (!existing) {
        await collection.insertOne(JSON.parse(JSON.stringify(machine)));
        insertedCount++;
      } else {
        const updateDoc = JSON.parse(JSON.stringify(machine));
        // Preserve user's uploaded main image if it exists in the database
        if (existing.imageUrl && !updateDoc.imageUrl) {
          updateDoc.imageUrl = existing.imageUrl;
        }

        // Merge galleryUrls to preserve any uploaded images, filtering out empty values
        const mergedGalleryUrls = Array.from(
          new Set([
            ...(updateDoc.galleryUrls || []),
            ...(existing.galleryUrls || []),
          ]),
        ).filter(Boolean);

        updateDoc.galleryUrls = mergedGalleryUrls;

        await collection.updateOne(
          { id: machine.id },
          {
            $set: updateDoc,
          },
        );
        updatedCount++;
      }
    }

    console.log(
      `Database sync complete: ${insertedCount} inserted, ${updatedCount} updated.`,
    );
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

main();
