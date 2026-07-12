const API_BASE_URL = "http://127.0.0.1:8001";

export type PlanOption = {
  id: string;
  title: string;
  activity: string;
  food: string;
  estimated_cost: string;
  transportation_note: string;
  environment: string;
  energy_match: string;
  reason: string;
};

export type GeneratePlansResponse = {
  outing_id: number;
  outing_name: string;
  generated_at: string;
  used_ai: boolean;
  plans: PlanOption[];
};

type ApiErrorResponse = {
  detail?: string | Array<{ msg?: string }>;
};

function getErrorMessage(
  errorData: ApiErrorResponse,
  fallback: string,
): string {
  if (typeof errorData.detail === "string") {
    return errorData.detail;
  }

  if (Array.isArray(errorData.detail)) {
    const message = errorData.detail
      .map((error) => error.msg)
      .filter(Boolean)
      .join(", ");

    return message || fallback;
  }

  return fallback;
}

async function throwApiError(
  response: Response,
  fallback: string,
): Promise<never> {
  const errorData = (await response
    .json()
    .catch(() => ({}))) as ApiErrorResponse;

  throw new Error(
    getErrorMessage(
      errorData,
      fallback,
    ),
  );
}

export async function generatePlans(
  outingId: number,
): Promise<GeneratePlansResponse> {
  const response = await fetch(
    `${API_BASE_URL}/outings/${outingId}/generate`,
    {
      method: "POST",
    },
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We could not generate plans.",
    );
  }

  return (await response.json()) as GeneratePlansResponse;
}