import { machines as initialMachines } from "@/app/data/machines";
import { getDb } from "@/app/lib/mongodb";
import { getCached } from "@/app/lib/redis";
import MachineDetailClient from "./MachineDetailClient";
import { Metadata } from "next";
import SEOJsonLd from "@/app/components/SEOJsonLd";

export async function generateStaticParams() {
  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
  if (isBuildPhase) {
    console.log("generateStaticParams: Bypassing DB query during Next.js build phase.");
    return initialMachines.map((machine) => ({
      id: machine.id,
    }));
  }

  try {
    const db = await getDb();
    const machines = await db.collection("machines").find({}, { projection: { id: 1 } }).toArray();
    return machines.map((machine) => ({
      id: machine.id,
    }));
  } catch (error) {
    console.error("Failed to generate static params dynamically, falling back to static:", error);
    return initialMachines.map((machine) => ({
      id: machine.id,
    }));
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  let machine = initialMachines.find((m) => m.id === id);
  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

  if (!isBuildPhase) {
    try {
      const dbMachine = await getCached(`machine:${id}`, async () => {
        const db = await getDb();
        return await db.collection("machines").findOne({ id });
      });
      if (dbMachine) {
        const { _id, ...rest } = dbMachine;
        machine = rest as any;
      }
    } catch (error) {
      console.error("Failed to fetch machine for metadata:", error);
    }
  }

  if (!machine) {
    return {
      title: "Machine Not Found | Monster Machines",
      description: "This colossal machine profile could not be found.",
    };
  }

  const title = `${machine.name} (${machine.model}) Specs & Telemetry | Monster Machines`;
  const description = `Discover the technical specifications, operating power, price, and layperson analogies for the ${machine.name}. Powered by ${machine.company.name} in ${machine.company.originCountry}.`;

  return {
    title,
    description,
    keywords: [
      machine.name,
      machine.model,
      machine.type,
      machine.scaleCategory,
      machine.superpower,
      "Heavy Machinery",
      "Colossal Vehicles",
    ],
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: machine.imageUrl,
          alt: machine.name,
        },
      ],
    },
  };
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let machine = initialMachines.find((m) => m.id === id);
  let allMachines: any[] = initialMachines;
  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

  if (!isBuildPhase) {
    try {
      const dbMachine = await getCached(`machine:${id}`, async () => {
        const db = await getDb();
        return await db.collection("machines").findOne({ id });
      });
      if (dbMachine) {
        const { _id, ...rest } = dbMachine;
        machine = rest as any;
      }
    } catch (error) {
      console.error("Failed to fetch machine for schema injection:", error);
    }

    try {
      allMachines = await getCached("machines:all", async () => {
        const db = await getDb();
        const machines = await db.collection("machines").find({}).toArray();
        return machines.map((m) => {
          const { _id, ...rest } = m;
          return rest;
        });
      });
    } catch (error) {
      console.error("Failed to fetch all machines on server:", error);
      allMachines = initialMachines;
    }
  }

  return (
    <>
      {machine && <SEOJsonLd machine={machine} />}
      <MachineDetailClient
        id={id}
        initialMachine={machine as any}
        initialAllMachines={allMachines as any[]}
      />
    </>
  );
}
