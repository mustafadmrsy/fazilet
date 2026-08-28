import { Star } from "lucide-react";
import { formatDateShortTR } from "@/lib/utils";
import type { testimonials } from "@/db/schema";

type Testimonial = typeof testimonials.$inferSelect;

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-0.5 text-accent-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-4"
              fill={i < testimonial.rating ? "currentColor" : "none"}
            />
          ))}
        </div>
        <span className="font-serif-display text-2xl text-ink-200">&rdquo;</span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-ink-700">{testimonial.comment}</p>
      <div className="space-y-1 border-t border-ink-100 pt-3 text-xs text-ink-500">
        {testimonial.tourTitle && (
          <p>
            <span className="font-medium text-ink-700">Katıldığı Tur:</span> {testimonial.tourTitle}
          </p>
        )}
        {testimonial.city && <p>{testimonial.city}</p>}
        {testimonial.tourDate && <p>{formatDateShortTR(testimonial.tourDate)}</p>}
      </div>
    </div>
  );
}
