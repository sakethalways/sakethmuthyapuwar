import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Saketh Muthyapuwar, full-stack & AI developer, Hyderabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const portrait = await readFile(join(process.cwd(), "assets/og-portrait.jpg")).catch(() => null);
  const src = portrait ? `data:image/jpeg;base64,${portrait.toString("base64")}` : null;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#F7F3EA", color: "#1C1C1C" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 760 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#6B665C" }}>Saketh Muthyapuwar</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>
            <span>I always wanted to be big.</span>
            <span>So I started building.</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FFB400" }} />
            Full-stack & AI developer and content creator, Hyderabad
          </div>
        </div>
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" width={440} height={630} style={{ objectFit: "cover", width: 440, height: 630 }} />
        )}
      </div>
    ),
    size,
  );
}
