import Image from "next/image";
import { Trash2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

const mediaFiles = [
  { src: "/images/tours/kaaba-day.svg", name: "kaaba-day.svg" },
  { src: "/images/tours/kaaba-night.svg", name: "kaaba-night.svg" },
  { src: "/images/tours/medina-dome.svg", name: "medina-dome.svg" },
  { src: "/images/tours/medina-winter.svg", name: "medina-winter.svg" },
];

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Medya Kütüphanesi</h1>
          <p className="text-sm text-ink-500">Sitede kullanılan görselleri yönetin.</p>
        </div>
        <Button>
          <UploadCloud className="size-4" />
          Görsel Yükle
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {mediaFiles.map((file) => (
          <div key={file.name} className="group relative overflow-hidden rounded-card border border-ink-100 bg-white">
            <div className="relative aspect-square">
              <Image src={file.src} alt={file.name} fill className="object-cover" />
            </div>
            <div className="flex items-center justify-between p-2">
              <p className="truncate text-[11px] text-ink-500">{file.name}</p>
              <button className="text-danger-600">
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
        <button className="flex aspect-square flex-col items-center justify-center gap-2 rounded-card border border-dashed border-ink-200 bg-ink-50 text-ink-400 hover:border-primary-400 hover:text-primary-600">
          <UploadCloud className="size-6" />
          <span className="text-xs">Yükle</span>
        </button>
      </div>
    </div>
  );
}
