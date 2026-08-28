"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FaqFormModal } from "@/components/admin/faq-form-modal";
import { formatDateShortTR } from "@/lib/utils";
import type { faqs } from "@/db/schema";

type Faq = typeof faqs.$inferSelect;

export function FaqsTableClient({ faqs }: { faqs: Faq[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <div className="mb-4 flex items-center justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="size-4" />
          Yeni Soru Ekle
        </Button>
      </div>

      <div className="rounded-card border border-ink-100 bg-white">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Soru</TableHead>
                <TableHead>Oluşturulma Tarihi</TableHead>
                <TableHead>İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {faqs.map((faq) => (
                <TableRow key={faq.id}>
                  <TableCell className="font-medium text-ink-900">{faq.question}</TableCell>
                  <TableCell className="text-xs text-ink-500">{formatDateShortTR(faq.createdAt)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button className="rounded-lg border border-ink-100 p-2 text-ink-500 hover:bg-ink-50">
                        <Pencil className="size-4" />
                      </button>
                      <button className="rounded-lg border border-danger-100 p-2 text-danger-600 hover:bg-danger-100">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="divide-y divide-ink-100 md:hidden">
          {faqs.map((faq) => (
            <div key={faq.id} className="flex items-center justify-between gap-2 p-4">
              <div>
                <p className="font-medium text-ink-900">{faq.question}</p>
                <p className="text-xs text-ink-500">{formatDateShortTR(faq.createdAt)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button className="rounded-lg border border-ink-100 p-2 text-ink-500">
                  <Pencil className="size-4" />
                </button>
                <button className="rounded-lg border border-danger-100 p-2 text-danger-600">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FaqFormModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
