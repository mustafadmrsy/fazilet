import { db } from "@/db/client";
import { FaqsTableClient } from "./faqs-table-client";

export default async function AdminFaqsPage() {
  const faqs = await db.query.faqs.findMany({ orderBy: (f, { asc }) => asc(f.sortOrder) });

  return <FaqsTableClient faqs={faqs} />;
}
