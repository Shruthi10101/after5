import type {
  CreateParticipantRequest,
  Participant,
} from "../types/participant";

const API_BASE_URL = "http://127.0.0.1:8001";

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

  throw new Error(getErrorMessage(errorData, fallback));
}

export async function createParticipant(
  outingId: number,
  participant: CreateParticipantRequest,
): Promise<Participant> {
  const response = await fetch(
    `${API_BASE_URL}/outings/${outingId}/participants`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(participant),
    },
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We could not join this outing.",
    );
  }

  return (await response.json()) as Participant;
}

export async function getParticipants(
  outingId: number,
): Promise<Participant[]> {
  const response = await fetch(
    `${API_BASE_URL}/outings/${outingId}/participants`,
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We could not load participants.",
    );
  }

  return (await response.json()) as Participant[];
}