import { NextResponse } from "next/server";

const OWNER = "petalpppsss-max";
const REPO = "perthsanta-hub";

async function githubRequest(path: string, method = "GET", body?: unknown) {
  const token = process.env.GITHUB_TOKEN;
  return fetch(`https://github.com{OWNER}/${REPO}/contents/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });
}

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    if (payload.password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Wrong password" }, { status: 401 });
    }

    if (payload.action === "login") {
      return NextResponse.json({ ok: true });
    }

    if (payload.action === "uploadImage") {
      const filePath = `public/${payload.filename}`;
      const existing = await githubRequest(filePath);
      let sha: string | undefined;
      if (existing.ok) {
        const data = await existing.json();
        sha = data.sha;
      }

      const uploadRes = await githubRequest(filePath, "PUT", {
        message: `Upload ${payload.filename} via phone admin`,
        content: payload.base64,
        ...(sha ? { sha } : {}),
      });

      if (!uploadRes.ok) {
        return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
      }
      return NextResponse.json({ ok: true, path: `/${payload.filename}` });
    }

    if (payload.action === "saveData") {
      const { siteConfig, generators } = payload;
      const fileContent = `export interface GeneratorItem {
  id: string;
  type: "comment" | "caption";
  title: string;
  description: string;
  artist: "PERTH" | "SANTA" | "DUO";
  category: string;
  brand: string;
  initials: string;
  badgeStyle: "black" | "red" | "light";
  url: string;
}

export interface SiteConfig {
  brandTitle: string;
  fullNames: string;
  heroSubtitle: string;
  heroImage: string;
  footerCredit: string;
  instagramUrl: string;
  twitterUrl: string;
}

export const SITE_CONFIG: SiteConfig = ${JSON.stringify(siteConfig, null, 2)};

export const ARTISTS = ["ALL", "PERTH", "SANTA", "DUO"] as const;

export const CATEGORIES = [
  "ALL",
  "FASHION",
  "BEAUTY",
  "FOOD & BEVERAGE",
  "MEDIA & BRANDS",
  "SERIES",
];

export const GENERATORS: GeneratorItem[] = ${JSON.stringify(generators, null, 2)};
`;

      const existing = await githubRequest("src/data/generators.ts");
      const existingData = await existing.json();

      const saveRes = await githubRequest("src/data/generators.ts", "PUT", {
        message: "Update generators via phone admin",
        content: Buffer.from(fileContent, "utf-8").toString("base64"),
        sha: existingData.sha,
      });

      if (!saveRes.ok) {
        return NextResponse.json({ error: "Failed to save changes" }, { status: 500 });
      }
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
