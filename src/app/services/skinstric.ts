import { SKINSTRIC_INTRO_API_URL } from "../lib/constants";

export const submitSkinstricData = async ({
  name,
  location,
}: {
  name: string | null;
  location: string | null;
}) => {
  if (!SKINSTRIC_INTRO_API_URL) {
    throw new Error("SKINSTRIC_INTRO_API_URL is not defined");
  }
  const res = await fetch(SKINSTRIC_INTRO_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      location,
    }),
  });
  const data = await res.json();
  return data;
};