"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

export function SettingsToggle({ name, defaultChecked }: { name: string; defaultChecked: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <>
      <input type="hidden" name={name} value={checked ? "true" : "false"} />
      <Switch checked={checked} onCheckedChange={setChecked} />
    </>
  );
}
