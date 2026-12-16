import { generateWebPageSchema } from "@/lib/schema";

export default function PageStructuredData({ path, title, description }) {
  const schema = generateWebPageSchema({ path, title, description });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}