const API_BASE_URL = "http://127.0.0.1:8001";

export type PreferenceRequest = {
  budget: string;
  transportation: string;
  dietary: string;
  environment: string;
  energy: string;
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

export async function savePreferences(
  outingId: number,
  preferences: PreferenceRequest,
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/outings/${outingId}/preferences`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(
        preferences,
      ),
    },
  );

  if (!response.ok) {
    await throwApiError(
      response,
      "Unable to save preferences.",
    );
  }
}