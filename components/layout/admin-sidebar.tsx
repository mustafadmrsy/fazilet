"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { adminNavGroups } from "@/lib/admin-nav";
import {
  AddressBookIcon,
  BookOpenIcon,
  BullhornIcon,
  CircleQuestionIcon,
  ClockRotateLeftIcon,
  GearIcon,
  HotelIcon,
  ImagesIcon,
  InboxIcon,
  MapLocationDotIcon,
  MessageIcon,
  StarHalfStrokeIcon,
  TrashCanIcon,
  UserGroupIcon,
} from "@/components/admin/admin-icons";

const iconMap = {
  grid: LayoutGrid,
  map: MapLocationDotIcon,
  addressBook: AddressBookIcon,
  inbox: InboxIcon,
  bookOpen: BookOpenIcon,
  circleQuestion: CircleQuestionIcon,
  starHalf: StarHalfStrokeIcon,
  hotel: HotelIcon,
  bullhorn: BullhornIcon,
  images: ImagesIcon,
  message: MessageIcon,
  userGroup: UserGroupIcon,
  gear: GearIcon,
  clockRotateLeft: ClockRotateLeftIcon,
  trashCan: TrashCanIcon,
};

export function AdminSidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={cn("flex h-full w-64 flex-col bg-primary-500", className)}>
      <div className="px-6 py-6">
        <p className="font-serif-display text-xl font-bold leading-tight text-white">
          FAZİLET
          <br />
          TURİZM
        </p>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-6">
        {adminNavGroups.map((group, gi) =>
          group.items.map((item) => {
            const Icon = iconMap[item.icon];
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-primary-50 transition-colors hover:bg-white/10",
                  active && "bg-primary-700 text-white",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {item.label}
              </Link>
            );
          }),
        )}
      </nav>
    </aside>
  );
}
