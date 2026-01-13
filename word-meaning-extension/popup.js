chrome.storage.local.get("selectedWord", async (data) => {
  if (!data.selectedWord) return;

  // 1️⃣ Clean the selected word
  let word = data.selectedWord
    .toLowerCase()
    .trim()
    .replace(/[^a-z\s]/g, ""); // keep letters & spaces

  document.getElementById("word").innerText = word;

  // 2️⃣ MULTI-WORD CHECK (PUT IT HERE 👇)
  if (word.includes(" ")) {
    document.getElementById("meaning").innerText =
      "Please select only one word.";
    return; // stop execution
  }

  // 3️⃣ API CALL
  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) throw new Error("Not found");

    const result = await response.json();
    const meaning =
      result[0].meanings[0].definitions[0].definition;

    document.getElementById("meaning").innerText = meaning;
  } catch (error) {
    document.getElementById("meaning").innerText =
      "Meaning not found.";
  }
});
