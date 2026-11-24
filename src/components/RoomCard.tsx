import { CalendarClock, DoorOpen, Users } from "lucide-react";
import type { Room } from "@/lib/types";

export function RoomCard({ room, bookingCount }: { room: Room; bookingCount: number }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-blush-200 bg-white shadow-card transition-shadow duration-300 ease-smooth hover:shadow-soft-lg">
      <div className="flex items-center justify-between bg-gradient-to-r from-rose-300 via-rose-400 to-lavender-300 p-6 text-white">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/30 transition-transform duration-300 ease-smooth hover:scale-105">
            <DoorOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
              Room
            </p>
            <h2 className="text-2xl font-bold leading-tight">{room.name}</h2>
          </div>
        </div>
        <span className="rounded-full bg-white/30 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider">
          {bookingCount} {bookingCount === 1 ? "Booking" : "Bookings"}
        </span>
      </div>
      <div className="grid grid-cols-2 divide-x divide-blush-200">
        <div className="flex items-center gap-2.5 p-4">
          <Users className="h-4 w-4 text-rose-400" />
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-400">Capacity</p>
            <p className="font-semibold text-ink">{room.capacity} seats</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 p-4">
          <CalendarClock className="h-4 w-4 text-rose-400" />
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink-400">Building</p>
            <p className="font-semibold text-ink">{room.building}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
