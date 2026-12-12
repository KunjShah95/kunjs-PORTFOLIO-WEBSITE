import { ImageResponse } from "next/og";
import { projectBySlug, projects, site } from "@/lib/site-data";

/** One static PNG per case study, rendered at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/**
 * Per-project share card: the project name and its key result on the same
 * near-black ground as the site's dark theme, with the one accent as a
 * rule. Every case study used to share the generic site-wide card, so a
 * link to Walkcast, OnRamp or BenchMax previewed identically — and told
 * the reader nothing about what the work was or what it measured.
 */

export const alt = "Case study share card";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  const lead = project?.metrics[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#f2f1ec",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 22,
              letterSpacing: 3,
              color: "#c4b5fd",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{ width: 44, height: 4, backgroundColor: "#8b5cf6", display: "flex" }}
            />
            {project ? `${project.category} · Case study` : "Case study"}
          </div>
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.02,
              display: "flex",
            }}
          >
            {project?.title ?? "Project"}
          </div>
          {lead && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <span style={{ fontSize: 64, fontWeight: 700, color: "#c4b5fd", display: "flex" }}>
                {lead.value}
              </span>
              <span style={{ fontSize: 30, color: "#b4b2aa", display: "flex" }}>{lead.label}</span>
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2c2c29",
            paddingTop: 28,
            fontSize: 24,
            color: "#8f8d85",
          }}
        >
          <span style={{ display: "flex" }}>{site.name}</span>
          <span style={{ display: "flex" }}>kunjshah.in/projects/{slug}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
