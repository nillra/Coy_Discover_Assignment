async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export const getFeed = () => request("/feed");
export const getMatches = () => request("/matches");
export const submitSwipe = (profileId, action) =>
  request("/swipe", {
    method: "POST",
    body: JSON.stringify({ profileId, action })
  });
