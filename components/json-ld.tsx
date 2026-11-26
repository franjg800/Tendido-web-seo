/** Un <script type="application/ld+json"> por página, con @graph (§6.5). */
export function JsonLd({ grafo }: { grafo: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
