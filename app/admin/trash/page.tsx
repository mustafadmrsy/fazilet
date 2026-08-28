import { RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminTrashPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif-display text-xl font-bold text-ink-900">Çöp Kutusu</h1>
          <p className="text-sm text-ink-500">Silinen içerikler 30 gün süreyle burada saklanır.</p>
        </div>
        <Button variant="danger">
          <Trash2 className="size-4" />
          Çöp Kutusunu Boşalt
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-ink-200 bg-white py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-ink-50 text-ink-300">
          <Trash2 className="size-6" />
        </span>
        <p className="font-medium text-ink-900">Çöp kutusu boş</p>
        <p className="max-w-xs text-sm text-ink-500">
          Sildiğiniz turlar, yazılar ve diğer içerikler burada geri yükleyebilmeniz için 30 gün
          süreyle tutulur.
        </p>
      </div>
    </div>
  );
}
