import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { readFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const isDownload = searchParams.get("download") === "1";

  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;

  if (url && anon) {
    try {
      const sb = createClient(url, anon);

      // 1. Check portfolio_assets table
      const { data: assetData } = await sb
        .from("portfolio_assets")
        .select("filename, data_base64")
        .eq("id", "cv")
        .single();

      if (assetData?.data_base64) {
        const buffer = Buffer.from(assetData.data_base64, "base64");
        const filename = assetData.filename || "Abhishek_Nikam_CV.pdf";
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="${filename}"`,
            "Cache-Control": "no-store",
          },
        });
      }

      // 2. Fallback check portfolio_profile row id=2 (zero-migration storage)
      const { data: profileAsset } = await sb
        .from("portfolio_profile")
        .select("name, summary")
        .eq("id", 2)
        .single();

      if (profileAsset?.summary) {
        const buffer = Buffer.from(profileAsset.summary, "base64");
        const filename = profileAsset.name || "Abhishek_Nikam_CV.pdf";
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="${filename}"`,
            "Cache-Control": "no-store",
          },
        });
      }
    } catch {
      // Fall through to static public/cv.pdf
    }
  }

  // 3. Fallback to bundled public/cv.pdf
  try {
    const filePath = path.join(process.cwd(), "public", "cv.pdf");
    const buffer = await readFile(filePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="Abhishek_Nikam_CV.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "CV not found" }, { status: 404 });
  }
}
