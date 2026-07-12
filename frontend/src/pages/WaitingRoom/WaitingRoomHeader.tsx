import {
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";

import type { Outing } from "../../types/outing";

type WaitingRoomHeaderProps = {
  outing: Outing;
};

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    undefined,
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );
}

function formatTime(time: string) {
  const [hourString, minuteString] =
    time.split(":");

  const hour = Number(hourString);

  const period =
    hour >= 12 ? "PM" : "AM";

  return `${hour % 12 || 12}:${minuteString} ${period}`;
}

function WaitingRoomHeader({
  outing,
}: WaitingRoomHeaderProps) {
  return (
    <motion.header
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="border-b-[1.5px] border-black pb-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em]">
        Waiting Room
      </p>

      <h1 className="font-display mt-4 text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
        {outing.name}
      </h1>

      <div className="mt-7 flex flex-wrap gap-6 text-sm">

        <div className="flex items-center gap-2">
          <CalendarDays size={17} />
          {formatDate(outing.outing_date)}
        </div>

        <div className="flex items-center gap-2">
          <Clock3 size={17} />
          {formatTime(outing.outing_time)}
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={17} />
          {outing.city}
        </div>

      </div>

      {outing.notes && (
        <p className="mt-6 max-w-xl leading-7 text-black/60">
          {outing.notes}
        </p>
      )}
    </motion.header>
  );
}

export default WaitingRoomHeader;