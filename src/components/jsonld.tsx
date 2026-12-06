export function JsonLd({ data }: { data: object | object[] }) {
  const arr = (Array.isArray(data) ? data : [data]).map((d) => { const { ["@context"]: _c, ...rest } = d as Record<string, unknown>; return rest; });
  const graph = { "@context": "https://schema.org", "@graph": arr };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}
