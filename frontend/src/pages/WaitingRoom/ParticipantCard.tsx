import { Check, Crown, UserRound } from "lucide-react";

import type { Participant } from "../../types/participant";

type ParticipantCardProps = {
  participant: Participant;
};

function ParticipantCard({
  participant,
}: ParticipantCardProps) {
  return (
    <article className="flex items-center justify-between border-b border-dashed border-black/30 py-4 last:border-0">
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-black bg-[#f5f0e8]">
          <UserRound size={18} />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <p className="font-semibold">
              {participant.display_name}
            </p>

            {participant.is_organizer && (
              <Crown size={15} />
            )}
          </div>

          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-black/45">
            {participant.status.replace("_", " ")}
          </p>
        </div>
      </div>

      <div className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-black bg-[#dce8d5]">
        <Check
          size={15}
          strokeWidth={2.5}
        />
      </div>
    </article>
  );
}

export default ParticipantCard;