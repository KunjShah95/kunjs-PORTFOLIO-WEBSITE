import { projects } from "@/lib/site-data";
import { StackFilterList } from "@/components/home/stack-filter-list";

/**
 * Tool groups, each matched against the stacks listed on the projects, so a
 * count here can never drift from the case studies. Runs on the server: the
 * browser receives only the few fields the list renders.
 */
const tools: readonly [string, RegExp][] = [
  ["FastAPI", /FastAPI/],
  ["React & Next.js", /React|Next\.js|TanStack/],
  ["Python", /Python|FastAPI|Flask/],
  ["Postgres", /PostgreSQL|Supabase/],
  ["Agent frameworks", /LangGraph|LangChain/],
  ["Vector search", /pgvector|ChromaDB/],
  ["GPU & inference", /CUDA|TensorRT|vLLM|llama\.cpp|YOLO/],
  ["Browser automation", /Playwright|Stagehand/],
  ["TypeScript", /TypeScript/],
  ["Firebase", /Firebase|Firestore/],
];

export function StackExplorer() {
  const groups = tools.map(([name, match]) => ({
    name,
    projects: projects
      .filter((p) => p.stack.some((s) => match.test(s)))
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        stack: p.stack.join(" · "),
      })),
  }));

  return <StackFilterList groups={groups.filter((g) => g.projects.length > 0)} />;
}
