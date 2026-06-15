import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { projects } from "../../db/schema.js";
import { desc } from "drizzle-orm";

export default async (req: Request): Promise<Response> => {
  if (req.method === "GET") {
    try {
      const allProjects = await db
        .select()
        .from(projects)
        .orderBy(desc(projects.createdAt));
      return Response.json(allProjects);
    } catch (err) {
      console.error("DB select error:", err);
      return Response.json({ error: "Failed to fetch projects" }, { status: 500 });
    }
  }

  if (req.method === "POST") {
    let body: {
      title?: string;
      description?: string;
      tag?: string;
      liveUrl?: string;
      sourceUrl?: string;
    };
    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const { title, description, tag, liveUrl, sourceUrl } = body;

    if (!title || !description || !tag) {
      return Response.json(
        { error: "title, description, and tag are required" },
        { status: 400 }
      );
    }

    try {
      const [created] = await db
        .insert(projects)
        .values({ title, description, tag, liveUrl: liveUrl ?? "", sourceUrl: sourceUrl ?? "" })
        .returning();
      return Response.json(created, { status: 201 });
    } catch (err) {
      console.error("DB insert error:", err);
      return Response.json({ error: "Failed to create project" }, { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/projects",
};
