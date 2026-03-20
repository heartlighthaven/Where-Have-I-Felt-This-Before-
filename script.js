<script>
  const prompts = [
    "When was the last time you remember feeling this way?",
    "When was the first time you felt something similar?",
    "What does this situation remind you of?",
    "What pattern might be repeating here?"
  ];

  const responses = new Array(prompts.length).fill("");
  let currentStep = 0;

  const startBtn = document.getElementById("startPatternTool");
  const toolBody = document.getElementById("patternToolBody");
  const promptText = document.getElementById("patternPrompt");
  const responseField = document.getElementById("patternResponse");
  const backBtn = document.getElementById("backPatternBtn");
  const nextBtn = document.getElementById("nextPatternBtn");
  const resultBox = document.getElementById("patternResult");
  const promptBox = document.querySelector(".prompt-box");
  const summaryText = document.getElementById("patternSummary");
  const resetBtn = document.getElementById("resetPatternBtn");

  function renderStep() {
    promptText.textContent = prompts[currentStep];
    responseField.value = responses[currentStep] || "";
    backBtn.style.visibility = currentStep === 0 ? "hidden" : "visible";
    nextBtn.textContent = currentStep === prompts.length - 1 ? "Finish" : "Next";
  }

  function buildSummary() {
    const first = responses[1]?.trim();
    const reminder = responses[2]?.trim();
    const pattern = responses[3]?.trim();

    let summary = "This may be touching something familiar, not just something happening in the present moment.";

    if (pattern) {
      summary = `A possible repeating pattern here may be: "${pattern}."`;
    } else if (reminder) {
      summary = `This situation may be echoing something familiar: "${reminder}."`;
    } else if (first) {
      summary = `This reaction may connect to an earlier experience you still carry with you: "${first}."`;
    }

    summaryText.textContent = summary;
  }

  startBtn.addEventListener("click", () => {
    toolBody.classList.remove("hidden");
    startBtn.classList.add("hidden");
    currentStep = 0;
    renderStep();
  });

  nextBtn.addEventListener("click", () => {
    responses[currentStep] = responseField.value;

    if (currentStep < prompts.length - 1) {
      currentStep++;
      renderStep();
    } else {
      buildSummary();
      promptBox.classList.add("hidden");
      resultBox.classList.remove("hidden");
    }
  });

  backBtn.addEventListener("click", () => {
    responses[currentStep] = responseField.value;

    if (currentStep > 0) {
      currentStep--;
      renderStep();
    }
  });

  resetBtn.addEventListener("click", () => {
    for (let i = 0; i < responses.length; i++) {
      responses[i] = "";
    }

    currentStep = 0;
    resultBox.classList.add("hidden");
    promptBox.classList.remove("hidden");
    startBtn.classList.remove("hidden");
    toolBody.classList.add("hidden");
    responseField.value = "";
  });
</script>