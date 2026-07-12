import { UsersRound } from "lucide-react";

import type { Participant } from "../../types/participant";
import ParticipantCard from "./ParticipantCard";

type ParticipantListProps = {
  participants: Participant[];
};

function ParticipantList({
  participants,
}: ParticipantListProps) {
  return (
    <section>
      <div className="flex items-center justify-between border-b-[1.5px] border-black pb-4">
        <div className="flex items-center gap-2">
          <UsersRound size={20} />

          <h2 className="font-display text-2xl font-semibold">
            Participants
          </h2>
        </div>

        <span className="text-sm font-semibold">
          {participants.length} joined
        </span>
      </div>

      <div className="mt-3">
        {participants.length === 0 ? (
          <div className="py-8 text-center text-sm text-black/55">
            Nobody has joined yet.
          </div>
        ) : (
          participants.map((participant) => (
            <ParticipantCard
              key={participant.id}
              participant={participant}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default ParticipantList;