// import { NextResponse } from "next/server";
// import { prisma } from "../../../../lib/prisma";

// type Params = { params: { ID: string } };

// // GET /api/locations/:id
// export async function GET(_req: Request, { params }: Params) {
//   const id = Number(params.ID);
//   if (Number.isNaN(id)) {
//     return NextResponse.json({ error: "Invalid id" }, { status: 400 });
//   }
//   try {
//     const location = await prisma.LocationMaster.findUnique({ where: { id } });
//     if (!location) return NextResponse.json({ error: "Not found" }, { status: 404 });
//     return NextResponse.json(location);
//   } catch {
//     return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
//   }
// }

// // PUT /api/locations/:id
// export async function PUT(req: Request, { params }: Params) {
//   const id = Number(params.ID);
//   if (Number.isNaN(id)) {
//     return NextResponse.json({ error: "Invalid id" }, { status: 400 });
//   }
//   try {
//     const body = await req.json();
//     const { location_name, location_code } = body || {};
//     if (!location_name && !location_code) {
//       return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
//     }

//     const updated = await prisma.LocationMaster.update({
//       where: { id },
//       data: { location_name, location_code },
//     });
//     return NextResponse.json(updated);
//   } catch (err: any) {
//     if (err?.code === "P2025") {
//       return NextResponse.json({ error: "Not found" }, { status: 404 });
//     }
//     if (err?.code === "P2002") {
//       return NextResponse.json({ error: "Email already exists" }, { status: 409 });
//     }
//     return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
//   }
// }

// // DELETE /api/locations/:id
// export async function DELETE(_req: Request, { params }: Params) {
//   const id = Number(params.ID);
//   if (Number.isNaN(id)) {
//     return NextResponse.json({ error: "Invalid id" }, { status: 400 });
//   }
//   try {
//     await prisma.LocationMaster.delete({ where: { id } });
//     return NextResponse.json({ ok: true });
//   } catch (err: any) {
//     if (err?.code === "P2025") {
//       return NextResponse.json({ error: "Not found" }, { status: 404 });
//     }
//     return NextResponse.json({ error: "Failed to delete location" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

type Params = { params: { ID: string } };

export async function GET(_req: Request, { params }: Params) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [rows]: any = await pool.query("SELECT * FROM `location_master` WHERE ID = ?", [params.ID]);
    if (rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error("Error fetching location:", err);
    return NextResponse.json({ error: "Failed to fetch location" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
    const { location_name, location_code } = await req.json();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [result]: any = await pool.query(
      "UPDATE `location_master` SET location_name = ?, location_code = ?, updatedAt = NOW() WHERE ID = ?",
      [location_name, location_code, params.ID]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ id: params.ID, location_name, location_code });
  } catch (err) {
    console.error("Error updating location:", err);
    return NextResponse.json({ error: "Failed to update location" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [result]: any = await pool.query("DELETE FROM `location_master` WHERE ID = ?", [params.ID]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting location:", err);
    return NextResponse.json({ error: "Failed to delete location" }, { status: 500 });
  }
}

