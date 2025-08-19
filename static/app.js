const textarea = document.getElementById("newsText");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const statusEl = document.getElementById("status");
const resultBox = document.getElementById("resultBox");
const resultLabel = document.getElementById("resultLabel");
const probText = document.getElementById("probText");

function setLoading(isLoading) {
  analyzeBtn.disabled = isLoading;
  analyzeBtn.textContent = isLoading ? "Analyzing…" : "Analyze";
  statusEl.textContent = isLoading ? "Sending text to the model…" : "";
}

function showResult(label, probability) {
  resultBox.classList.remove("hidden");
  const pct = (Number(probability) * 100).toFixed(1) + "%";

  resultLabel.textContent = label?.toUpperCase() || "—";
  resultLabel.classList.remove("badge--real", "badge--fake");

  if (label?.toUpperCase() === "REAL") {
    resultLabel.classList.add("badge--real");
  } else if (label?.toUpperCase() === "FAKE") {
    resultLabel.classList.add("badge--fake");
  }
  probText.textContent = `Probability: ${pct}`;
}

async function predict(text) {
  const res = await fetch("/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`Server error (${res.status}) ${msg}`);
  }
  return res.json();
}

analyzeBtn.addEventListener("click", async () => {
  const text = textarea.value.trim();
  resultBox.classList.add("hidden");
  statusEl.textContent = "";

  if (!text) {
    statusEl.textContent = "Please paste some text first.";
    textarea.focus();
    return;
  }

  try {
    setLoading(true);
    const data = await predict(text);
    // Expected: { label: "FAKE" | "REAL", probability: 0.0–1.0 }
    showResult(data.label, data.probability ?? 0.5);
  } catch (err) {
    statusEl.textContent = err.message || "Something went wrong.";
  } finally {
    setLoading(false);
  }
});

clearBtn.addEventListener("click", () => {
  textarea.value = "";
  statusEl.textContent = "";
  resultBox.classList.add("hidden");
  textarea.focus();
});
