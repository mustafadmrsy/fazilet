import { db } from "@/db/client";
import { AnnouncementsClient } from "./announcements-client";

export default async function AdminAnnouncementsPage() {
  const announcements = await db.query.announcements.findMany({
    orderBy: (a, { desc }) => desc(a.createdAt),
  });

  return <AnnouncementsClient announcements={announcements} />;
}
