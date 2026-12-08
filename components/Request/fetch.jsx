const API_ROOT = (
  process.env.EXPO_PUBLIC_FETCH_ADDRESS || "http://127.0.0.1:8000/rooms/"
).replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_ROOT}/${path.replace(/^\//, "")}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      body.detail || body.error || `Request failed (${response.status})`,
    );
  return body;
}

export const fetchEvents = () => apiRequest("events");
export const fetchRequests = () => apiRequest("req_json");
export const fetchResponses = () => apiRequest("res_json");

export let request_fetch = 0;
const listeners = [];
export const setRequestFetch = (value) => { request_fetch = value; listeners.forEach((listener) => listener(value)); };
export const getFetchRequest = () => request_fetch;
export const subscribeFetchRequest = (listener) => { listeners.push(listener); return () => listeners.splice(listeners.indexOf(listener), 1); };
export const FetchResponse = () => null;
export const FetchExtraction = () => null;
export const FetchAllExtraction = () => null;
