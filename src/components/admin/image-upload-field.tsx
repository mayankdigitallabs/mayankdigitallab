"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function ImageUploadField({
  inputId,
  label,
  bucket = "media",
}: {
  inputId: string;
  label: string;
  bucket?: string;
}) {
  const supabase = createSupabaseBrowserClient();
  const [status, setStatus] = useState("");

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setStatus("Uploading...");
    const filePath = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from(bucket).upload(filePath, file);

    if (error) {
      setStatus(error.message);
      return;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    const input = document.getElementById(inputId) as HTMLInputElement | null;
    if (input && data?.publicUrl) {
      input.value = data.publicUrl;
    }

    setStatus("Uploaded");
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-slate-600">{label}</p>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {status ? <p className="text-xs text-slate-500">{status}</p> : null}
    </div>
  );
}
