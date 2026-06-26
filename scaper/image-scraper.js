import axios from "axios";
import * as cheerio from "cheerio";
import sharp from "sharp";
import mongoose from "mongoose";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, options = {}, retries = 4, delay = 2000) {
  try {
    return await axios.get(url, options);
  } catch (error) {
    const isRateLimitOrNetwork =
      error.response?.status === 429 ||
      error.response?.status === 503 ||
      error.code === "ECONNABORTED" ||
      !error.response;

    if (retries > 0 && isRateLimitOrNetwork) {
      console.warn(`   ⚠️ Fetch failed (status: ${error.response?.status || error.code || 'Network Error'}). Retrying in ${delay}ms... (Remaining retries: ${retries})`);
      await sleep(delay);
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }
    throw error;
  }
}

// 1. Schema matching the application's MongoDB structure, allowing flexible fields
const MachineImageCollectionSchema = new mongoose.Schema({
  machineId: { type: String, required: true, unique: true, index: true },
  images: [
    {
      binaryData: { type: Buffer, required: true },
      contentType: { type: String, default: "image/webp" },
    },
  ],
});

const MachineSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  imageUrl: { type: String },
  galleryUrls: [{ type: String }],
  primaryImageIndex: { type: Number, default: 0 },
}, { strict: false });

const MachineImageCollection =
  mongoose.models.MachineImageCollection ||
  mongoose.model("MachineImageCollection", MachineImageCollectionSchema);
const Machine =
  mongoose.models.Machine || mongoose.model("Machine", MachineSchema);

// Category mapping for machines on Wikimedia Commons
const categorySlugs = {
  "belaz-75710": "BelAZ-75710",
  "caterpillar-6090-fs": "Caterpillar_6090",
  "liebherr-lr-13000": "Liebherr_LR_13000",
  "bagger-293": "Bagger_293",
  "wartsila-rt-flex96c": "Wärtsilä_RT-flex96C",
  "emma-maersk": "Emma_Mærsk_(ship,_2006)",
  "nasa-crawler-transporter-2": "Crawler-transporters",
  "stratolaunch-roc": "Scaled_Composites_Stratolaunch",
  "prelude-flng": "Prelude_FLNG",
  "pioneering-spirit": "Pioneering_Spirit_(ship,_2013)",
  "bertha": "Bertha_(tunnel_boring_machine)",
  "overburden-conveyor-bridge-f60": "Overburden_conveyor_bridge_F60",
  "large-hadron-collider": "Large_Hadron_Collider",
  "fast-telescope": "Five-hundred-meter_Aperture_Spherical_Telescope",
  "general-electric-ge9x": "General_Electric_GE9X",
  "mtu-dd-16v4000": "MTU_engines",
  "cummins-qsk60": "Cummins_engines",
  "alco-251c": "ALCO_locomotives",
  "pratt-whitney-pw4056": "Pratt_%26_Whitney_PW4000"
};

/**
 * Executes target scraping & search pipeline to gather up to 4 compressed WebP images
 * @param {string} machineId - System ID key (e.g., 'belaz-75710')
 * @param {string} searchSlug - Target Category name on Wikimedia Commons
 * @param {string} machineName - Display name of the machine
 */
async function scrapeAndStoreImages(machineId, searchSlug, machineName) {
  try {
    console.log(`🤖 Starting automated image collection loop for: ${machineName} (${machineId})...`);

    const discoveredUrls = [];

    // Method A: Scraping Wikimedia Category page
    try {
      const wikiCategoryUrl = `https://commons.wikimedia.org/wiki/Category:${searchSlug}`;
      const { data } = await fetchWithRetry(wikiCategoryUrl, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
        timeout: 10000,
      });

      const $ = cheerio.load(data);
      $(".gallerytext a, .mw-category-group a").each((_, element) => {
        const href = $(element).attr("href");
        if (
          href &&
          href.includes("File:") &&
          !href.toLowerCase().includes("stamp") &&
          !href.toLowerCase().includes("icon")
        ) {
          const fileSegment = href.split("File:")[1];
          const cleanFileUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${fileSegment}?width=1920`;

          if (
            !discoveredUrls.includes(cleanFileUrl) &&
            discoveredUrls.length < 4
          ) {
            discoveredUrls.push(cleanFileUrl);
          }
        }
      });
    } catch (e) {
      console.log(`   ⚠️ Category page fetch skipped or not found for slug: ${searchSlug}.`);
    }

    // Method B: Search Fallback via Search API
    if (discoveredUrls.length < 4) {
      try {
        console.log(`   🔍 Searching Wikimedia Commons API for: "${machineName}"...`);
        const searchApiUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(machineName)}&format=json&srnamespace=6&srlimit=10`;
        const { data: searchData } = await fetchWithRetry(searchApiUrl, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
          timeout: 10000,
        });

        if (searchData.query?.search) {
          for (const item of searchData.query.search) {
            if (discoveredUrls.length >= 4) break;
            const title = item.title;
            if (title && title.startsWith("File:")) {
              const fileSegment = title.split("File:")[1];
              if (!fileSegment.toLowerCase().includes("stamp") && !fileSegment.toLowerCase().includes("icon")) {
                const cleanFileUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileSegment)}?width=1920`;
                if (!discoveredUrls.includes(cleanFileUrl)) {
                  discoveredUrls.push(cleanFileUrl);
                }
              }
            }
          }
        }
      } catch (searchError) {
        console.error("   ⚠️ Wikimedia Commons search API failed:", searchError.message);
      }
    }

    if (discoveredUrls.length === 0) {
      console.log(`❌ Zero viable master photos identified for: ${machineName}`);
      return;
    }

    console.log(`🎯 Identified ${discoveredUrls.length} image sources. Downloading and compressing...`);
    const binaryImageBlocks = [];
    const internalAPILinkReferences = [];

    // Download and optimize assets in memory
    for (let i = 0; i < discoveredUrls.length; i++) {
      try {
        if (i > 0) {
          await sleep(1000); // 1s delay to respect Wikimedia API limits
        }
        console.log(`   ⚡ Streaming file [${i + 1}/${discoveredUrls.length}]: ${discoveredUrls[i]}`);
        const response = await fetchWithRetry(discoveredUrls[i], {
          responseType: "arraybuffer",
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
          timeout: 15000,
        });
        const sourceBuffer = Buffer.from(response.data);

        // Compress cleanly into 80% quality WebP
        const optimizedWebPBuffer = await sharp(sourceBuffer)
          .webp({ quality: 80, effort: 6 })
          .resize(1920, 1080, { fit: "inside", withoutEnlargement: true })
          .toBuffer();

        binaryImageBlocks.push({
          binaryData: optimizedWebPBuffer,
          contentType: "image/webp",
        });

        internalAPILinkReferences.push(`/api/machines/${machineId}/image?index=${i}`);

        console.log(`   ⏱️ Pausing for 2.5s to respect rate limits...`);
        await sleep(2500);
      } catch (assetError) {
        console.error(`   ⚠️ Failed streaming asset matrix frame ${i}:`, assetError.message);
        // Even if it fails, sleep a bit so the server doesn't block the next attempt
        await sleep(2000);
      }
    }

    if (binaryImageBlocks.length === 0) {
      console.log(`❌ No assets could be downloaded or optimized successfully for ${machineName}.`);
      return;
    }

    // Save image binaries to database
    await MachineImageCollection.findOneAndUpdate(
      { machineId: machineId },
      { $set: { images: binaryImageBlocks } },
      { upsert: true, new: true }
    );

    // Bind URL references to Machine document
    const updatedDocument = await Machine.findOneAndUpdate(
      { id: machineId },
      {
        $set: {
          imageUrl: internalAPILinkReferences[0] || "",
          galleryUrls: internalAPILinkReferences,
          primaryImageIndex: 0,
        },
      },
      { new: true }
    );

    if (updatedDocument) {
      console.log(`   ✅ Images successfully bound in MongoDB for: ${machineName}`);
    } else {
      console.log(`   ⚠️ Machine metadata item matching '${machineId}' was not found in the DB. Binaries saved independently.`);
    }
  } catch (globalFault) {
    console.error(`❌ Critical runtime crash in scraper pipeline for ${machineId}:`, globalFault.message);
  }
}

// Main execution routine
async function runAllScrapes() {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      "mongodb+srv://Admin:mongodbPASS@auth.rnlfnk4.mongodb.net/mega-machines";
    
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
      console.log("🔌 Connected securely to MongoDB instance.");
    }

    // Query all machines
    const machines = await Machine.find({});
    console.log(`🔍 Total machines in DB: ${machines.length}`);

    // Filter those without images
    const targetMachines = machines.filter(
      (m) => !m.imageUrl || m.imageUrl.trim() === "" || (m.galleryUrls && m.galleryUrls.length === 0)
    );
    console.log(`🎯 Identified ${targetMachines.length} machines lacking images.`);

    for (const machine of targetMachines) {
      const slug = categorySlugs[machine.id] || machine.name.replace(/\s+/g, "_");
      await scrapeAndStoreImages(machine.id, slug, machine.name);
      await sleep(2000); // 2s delay between machines
    }

    console.log("🎉 All automated download tasks complete.");
  } catch (error) {
    console.error("Scraper execution failed:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Database safely disconnected.");
  }
}

runAllScrapes();
