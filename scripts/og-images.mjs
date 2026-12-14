// Draws a 1200x630 sharing image for every page. Called by scripts/postbuild.mjs.
import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";

const font = (name, pkg, weight) => ({
  name,
  weight,
  style: "normal",
  data: fs.readFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff`),
});
const el = (type, style, children) => ({ type, props: { style: { display: "flex", ...style }, children } });

export const writeOgImages = async (pages, ogImage, dist) => {
  const fonts = [font("Space Grotesk", "space-grotesk", 700), font("DM Sans", "dm-sans", 500)];
  // White version of the logo, for the dark background
  const alpha = await sharp("brand/aspireedge-logo-original.png").ensureAlpha().extractChannel("alpha").toBuffer();
  const white = await sharp({ create: { width: 640, height: 142, channels: 3, background: "#ffffff" } }).joinChannel(alpha).png().toBuffer();
  const logo = `data:image/png;base64,${white.toString("base64")}`;

  for (const page of pages) {
    const label = page.parents?.[0]?.name ?? (page.path === "/" ? "IT services, courses and internships" : "Aspireedge Group");
    const svg = await satori(
      el("div", {
        width: 1200, height: 630, flexDirection: "column", justifyContent: "space-between", padding: "70px 80px 60px",
        backgroundImage: "linear-gradient(135deg, #050B18 0%, #071A3D 50%, #155EEF 100%)", borderTop: "12px solid #00C2FF", color: "#ffffff",
      }, [
        { type: "img", props: { src: logo, width: 360, height: 80, style: {} } },
        el("div", { flexDirection: "column" }, [
          el("div", { fontFamily: "DM Sans", fontSize: 30, color: "#00C2FF", marginBottom: 18 }, label),
          el("div", { fontFamily: "Space Grotesk", fontSize: page.ogTitle.length > 42 ? 60 : 76, lineHeight: 1.12, maxWidth: 1000 }, page.ogTitle),
        ]),
        el("div", { fontFamily: "DM Sans", fontSize: 28, color: "#D6E4FF" }, "aspireedgegroup.com  |  Bhubaneswar, Odisha, India"),
      ]),
      { width: 1200, height: 630, fonts },
    );
    const target = path.join(dist, ogImage(page));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    await sharp(new Resvg(svg).render().asPng()).png({ palette: true, quality: 85 }).toFile(target);
  }
};
