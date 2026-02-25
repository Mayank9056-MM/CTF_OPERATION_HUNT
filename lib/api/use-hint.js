export const useHintRequest = async ({ challengeId, hintIndex }) => {
    const res = await fetch("/api/challenges/use-hint", {
        method: "POST",
        body: JSON.stringify({ challengeId, hintIndex }),
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!res.ok) {
        throw new Error("Failed to use hint");
    }



    const data = await res.json();
    console.log("Hint response:", data);

    return data;
}; 