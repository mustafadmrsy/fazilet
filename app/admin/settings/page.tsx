import { db } from "@/db/client";
import { SettingsForm } from "./settings-form";

export default async function AdminSettingsPage() {
  const allSettings = await db.query.siteSettings.findMany();
  const settingsMap = Object.fromEntries(allSettings.map((s) => [s.key, s.value ?? ""]));

  return <SettingsForm settings={settingsMap} />;
}
