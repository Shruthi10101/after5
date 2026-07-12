export type PlanningMode = "solo" | "group";

export type CreateOutingRequest = {
  name: string;
  planning_mode: PlanningMode;
  outing_date: string;
  outing_time: string;
  city: string;
  notes: string | null;
};

export type Outing = {
  id: number;
  name: string;
  planning_mode: PlanningMode;
  outing_date: string;
  outing_time: string;
  city: string;
  notes: string | null;
  invite_code: string | null;
  created_at: string;
};