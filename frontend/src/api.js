const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "No se pudo completar la solicitud.");
  }

  return data;
};

export const loginRequest = async ({ email, password }) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  return parseResponse(response);
};

export const protectedRequest = async (token) => {
  const response = await fetch(`${API_URL}/protected`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return parseResponse(response);
};
