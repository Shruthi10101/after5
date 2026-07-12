export type ParticipantStatus =
  | "joined"
  | "preferences_submitted"
  | "ready";

export type Participant = {
  id: number;
  outing_id: number;
  display_name: string;
  is_organizer: boolean;
  status: ParticipantStatus;
  joined_at: string;
};

export type CreateParticipantRequest = {
  display_name: string;
};