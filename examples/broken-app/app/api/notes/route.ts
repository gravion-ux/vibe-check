import { db } from "@/src/db";

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query(`DELETE FROM notes WHERE id = ${id}`);
  return Response.json({ ok: true });
}
