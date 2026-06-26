import { MongoClient } from "mongodb";

async function test() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return;
  console.log("Connecting...");
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected.");
    const db = client.db();
    const collection = db.collection("machines");
    
    console.log("Fetching one document...");
    const doc = await collection.findOne({ id: "belaz-75710" });
    if (doc) {
      console.log("Keys and sizes:");
      for (const [key, value] of Object.entries(doc)) {
        const str = JSON.stringify(value);
        console.log(`- ${key}: ${str.length} bytes`);
      }
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
    console.log("Closed.");
  }
}

test();
