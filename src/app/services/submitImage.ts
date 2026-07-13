export const submitImage = async (base64: string) => {
  try {
    const response = await fetch(
      "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseTwo",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: base64,
        }),
      },
    );
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage);
    }
    console.log("Image submitted successfully");
    const result = await response.json();
    console.log("Response data:", result);
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
