import type {
  CreateOutingRequest,
  Outing,
} from "../types/outing";

const API_BASE_URL =
  "http://127.0.0.1:8001";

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
    return (
      errorData.detail
        .map((error) => error.msg)
        .filter(Boolean)
        .join(", ") || fallback
    );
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

export async function createOuting(
  outingData: CreateOutingRequest,
): Promise<Outing> {
  const response = await fetch(
    `${API_BASE_URL}/outings`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(
        outingData,
      ),
    },
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We could not create your outing.",
    );
  }

  return (await response.json()) as Outing;
}

export async function findOutingByInviteCode(
  inviteCode: string,
): Promise<Outing> {
  const response = await fetch(
    `${API_BASE_URL}/outings/code/${inviteCode}`,
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We couldn't find that outing.",
    );
  }

  return (await response.json()) as Outing;
}

export async function getOuting(
  outingId: number,
): Promise<Outing> {
  const response = await fetch(
    `${API_BASE_URL}/outings/${outingId}`,
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "We couldn't load that outing.",
    );
  }

  return (await response.json()) as Outing;
}