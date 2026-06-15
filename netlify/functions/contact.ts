import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { contactMessages } from "../../db/schema.js";

export default async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let body: { name?: string; email?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { name, email, message } = body;

  if (!name || !email || !message) {
    return Response.json(
      { error: "name, email, and message are required" },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return Response.json({ error: "Invalid email address" }, { status: 400 });
  }

  try {
    const [saved] = await db
      .insert(contactMessages)
      .values({ name, email, message })
      .returning();

    return Response.json(
      { success: true, id: saved.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("DB insert error:", err);
    return Response.json({ error: "Failed to save message" }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/contact",
};
