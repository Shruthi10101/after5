import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Ticket,
} from "lucide-react";

import Button from "../../components/ui/Button";
import type { Outing } from "../../types/outing";

type OutingPreviewProps = {
  outing: Outing;
  displayName: string;
  isJoining: boolean;
  errorMessage: string;
  onDisplayNameChange: (value: string) => void;
  onBack: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

function formatDate(dateValue: string): string {
  return new Date(`${dateValue}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function formatTime(timeValue: string): string {
  const [hoursString, minutesString] = timeValue.split(":");

  const hours = Number(hoursString);
  const minutes = Number(minutesString);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
}

function OutingPreview({
  outing,
  displayName,
  isJoining,
  errorMessage,
  onDisplayNameChange,
  onBack,
  onSubmit,
}: OutingPreviewProps) {
  return (
    <form onSubmit={onSubmit}>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold transition hover:-translate-x-1"
      >
        <ArrowLeft size={17} />
        Try another code
      </button>

      <div className="mt-8 rotate-[-1deg] border-[1.5px] border-black bg-[#f5f0e8] p-7 shadow-[5px_5px_0_#171717]">
        <Ticket size={28} strokeWidth={1.6} />

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em]">
          You're joining
        </p>

        <h1 className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          {outing.name}
        </h1>

        <div className="mt-7 grid gap-5 border-y border-dashed border-black/35 py-5 sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <CalendarDays size={17} className="mt-0.5 shrink-0" />

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                Date
              </p>

              <p className="mt-1 text-sm font-medium">
                {formatDate(outing.outing_date)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Clock3 size={17} className="mt-0.5 shrink-0" />

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                Time
              </p>

              <p className="mt-1 text-sm font-medium">
                {formatTime(outing.outing_time)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <MapPin size={17} className="mt-0.5 shrink-0" />

            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">
                City
              </p>

              <p className="mt-1 text-sm font-medium">
                {outing.city}
              </p>
            </div>
          </div>
        </div>

        {outing.notes && (
          <div className="mt-5 border-l-[3px] border-black pl-4 italic text-black/60">
            "{outing.notes}"
          </div>
        )}
      </div>

      <label className="mt-10 block">
        <span className="font-display block text-3xl font-semibold">
          What should we call you?
        </span>

        <input
          required
          autoFocus
          type="text"
          maxLength={80}
          value={displayName}
          onChange={(event) =>
            onDisplayNameChange(event.target.value)
          }
          placeholder="Your name"
          className="mt-5 w-full border-0 border-b-[1.5px] border-black bg-transparent px-0 py-3 text-xl outline-none placeholder:text-black/25 focus:border-b-[3px]"
        />
      </label>

      {errorMessage && (
        <div className="mt-6 border-[1.5px] border-black bg-[#f2d9cf] px-4 py-3 text-sm font-medium">
          {errorMessage}
        </div>
      )}

      <Button
        type="submit"
        disabled={isJoining || !displayName.trim()}
        className="mt-8 w-full sm:w-auto"
      >
        {isJoining ? "Joining..." : "Join the plan"}

        {!isJoining && <ArrowRight size={18} />}
      </Button>
    </form>
  );
}

export default OutingPreview;