import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { lookFor } from "@/components/atmosphere/palettes";
import { projectBySlug, projects, site } from "@/lib/site-data";

/** One static PNG per case study, rendered at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/**
 * Per-project share card: the project's name and lead result on its own
 * light, with the product window running off the bottom edge. Projects
 * without a recording show their measurements in the window's place.
 */
export const alt = "Case study share card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0e1416";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  const { light } = lookFor(slug);
  const root = process.cwd();
  const font = await readFile(join(root, "app/fonts/overused-grotesk-latin-500-normal.woff"));
  const poster = project?.video
    ? `data:image/jpeg;base64,${(await readFile(join(root, "public", `${project.video}.jpg`))).toString("base64")}`
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundImage: `linear-gradient(to bottom, ${light.sky} 0%, ${light.horizon} 58%, ${light.far} 82%, ${light.near} 118%)`,
          color: INK,
          fontFamily: "Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "60px 64px", width: 640 }}>
          <span style={{ fontSize: 28, display: "flex" }}>{site.name}</span>
          <span
            style={{
              marginTop: 84,
              fontSize: (project?.title.length ?? 0) > 14 ? 64 : 100,
              letterSpacing: (project?.title.length ?? 0) > 14 ? -2.5 : -4.5,
              lineHeight: 1,
              display: "flex",
            }}
          >
            {project?.title ?? site.name}
          </span>
          <span style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, display: "flex" }}>
            {project?.summary}
          </span>
        </div>
        {poster ? (
          <div
            style={{
              position: "absolute",
              left: 700,
              top: 120,
              width: 860,
              display: "flex",
              flexDirection: "column",
              borderRadius: 18,
              overflow: "hidden",
              backgroundColor: "#ffffff",
            }}
          >
            <div style={{ height: 38, display: "flex", alignItems: "center", paddingLeft: 18 }}>
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  style={{ width: 11, height: 11, borderRadius: 6, marginRight: 8, backgroundColor: "#dde4e4" }}
                />
              ))}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={538} src={poster} width={860} />
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              left: 700,
              bottom: 0,
              width: 440,
              display: "flex",
              flexDirection: "column",
              padding: "14px 34px 30px",
              borderTopLeftRadius: 18,
              borderTopRightRadius: 18,
              backgroundColor: "#ffffff",
            }}
          >
            {project?.metrics.map((metric, i) => (
              <div
                key={metric.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "20px 0",
                  borderTop: i === 0 ? "none" : "1px solid #e3e8e8",
                }}
              >
                <span style={{ fontSize: 58, letterSpacing: -2.5, lineHeight: 1.05, display: "flex" }}>{metric.value}</span>
                <span style={{ marginTop: 6, fontSize: 24, color: "#445055", display: "flex" }}>{metric.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    ),
    { ...size, fonts: [{ name: "Grotesk", data: font, weight: 500, style: "normal" }] },
  );
}
