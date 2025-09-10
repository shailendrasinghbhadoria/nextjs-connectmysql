// import { NextResponse } from "next/server";
// import { prisma } from "../../../lib/prisma"; // adjust path if you don't use src/

// // GET /api/locations
// export async function GET() {
//   try {
//     const locations = await prisma.LocationMaster.findMany({ orderBy: { ID: 1 } });
//     return NextResponse.json(locations);
  
//   } catch (err) {
//     return NextResponse.json({ error: err }, { status: 500 });
//   }
// }

// // POST /api/users
// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { location_name, location_code } = body || {};

//     if (!location_name || !location_code) {
//       return NextResponse.json({ error: "location name and location code are required" }, { status: 400 });
//     }

//     const created = await prisma.LocationMaster.create({ data: { location_name, location_code } });
//     return NextResponse.json(created, { status: 201 });
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (err: any) {
//     // Handle duplicate email nicely
//     if (err?.code === "P2002") {
//       return NextResponse.json({ error: "Email already exists" }, { status: 409 });
//     }
//     return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM `location_master` ORDER BY ID ASC");
    return NextResponse.json(rows);
  } catch (err) {
    console.error("Error fetching locations:", err);
    return NextResponse.json({ error: "Failed to fetch locations" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { location_name, location_code } = await req.json();
    if (!location_name || !location_code) {
      return NextResponse.json({ error: "location_name and location_code are required" }, { status: 400 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [result]: any = await pool.query(
      "INSERT INTO `location_master` (location_name, location_code, createdAt, updatedAt) VALUES (?, ?, NOW(), NOW())",
      [location_name, location_code]
    );

    return NextResponse.json({ id: result.insertId, location_name, location_code }, { status: 201 });
  } catch (err) {
    console.error("Error creating location:", err);
    return NextResponse.json({ error: "Failed to create location" }, { status: 500 });
  }
}

