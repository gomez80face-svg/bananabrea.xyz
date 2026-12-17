const steps = [
  {
    kicker: "BEFORE YOU BEGIN",
    title: "Ready to explore?",
    icon: "✿",
    description: "Homebrew is software made by independent creators. This guide helps you prepare and find reliable information—it does not install anything on your console.",
    tips: [
      "Keep your console plugged in during setup.",
      "Use software only from its official project page.",
      "This site does not provide exploits, files, or game downloads."
    ]
  },
  {
    kicker: "STEP 01 · GET PREPARED",
    title: "Make a safe starting point.",
    icon: "▣",
    description: "Before making changes, take time to prepare your console and storage. Check that your equipment and system version meet the requirements in the current project documentation.",
    tips: [
      "Back up important files already on your SD card.",
      "Make sure the console has a stable power source.",
      "If anything is unclear, pause and check a trusted guide."
    ]
  },
  {
    kicker: "STEP 02 · FIND A TRUSTED GUIDE",
    title: "Check the source and version.",
    icon: "⌕",
    description: "Console homebrew projects can change over time. Find the project's official documentation and confirm it is current for your console before following any setup instructions.",
    tips: [
      "Look for the project's official website or repository.",
      "Avoid files or instructions shared by unknown accounts.",
      "Never enter personal information on an unofficial page."
    ]
  },
  {
    kicker: "STEP 03 · CHOOSE HOMEBREW",
    title: "Stick to software you trust.",
    icon: "✦",
    description: "Choose homebrew apps from their creators' official pages and read what each app does before installing. This demo does not download or install software.",
    tips: [
      "Check the app's requirements and compatibility.",
      "Only use files you understand and trust.",
      "Commercial game downloads are not provided here."
    ]
  },
  {
    kicker: "STEP 04 · FINISH SAFELY",
    title: "Follow the guide to the end.",
    icon: "✓",
    description: "Use the official guide's final instructions to finish and return to your console menu. If your screen or result differs from the guide, stop and get help rather than guessing.",
    tips: [
      "Do not unplug the console during an update or install.",
      "Keep a copy of the guide nearby while you work.",
      "Check that everything works before making more changes."
    ]
  }
];

let currentStep = 0;
const icon = document.querySelector("#step-icon");
const kicker = document.querySelector("#step-kicker");
const title = document.querySelector("#step-title");
const description = document.querySelector("#step-description");
const tipList = document.querySelector("#tip-list");
const progressFill = document.querySelector("#progress-fill");
const progressLabel = document.querySelector("#progress-label");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const stepItems = [...document.querySelectorAll("#step-list li")];

function renderStep() {
  const step = steps[currentStep];
  icon.textContent = step.icon;
  kicker.textContent = step.kicker;
  title.textContent = step.title;
  description.textContent = step.description;
  tipList.replaceChildren(...step.tips.map((tip) => {
    const item = document.createElement("li");
    const check = document.createElement("span");
    check.textContent = "✓";
    item.append(check, document.createTextNode(tip));
    return item;
  }));
  progressFill.style.width = `${currentStep * 25}%`;
  progressLabel.innerHTML = `${currentStep === 0 ? "Welcome" : `Step ${String(currentStep).padStart(2, "0")}`} <span>•</span> ${currentStep} of 4`;
  backButton.disabled = currentStep === 0;
  nextButton.innerHTML = currentStep === steps.length - 1
    ? 'Start again <span aria-hidden="true">↺</span>'
    : `${currentStep === 0 ? "Start here" : "Next step"} <span aria-hidden="true">→</span>`;

  stepItems.forEach((item, index) => {
    item.classList.toggle("active", index === currentStep);
    item.classList.toggle("complete", index > 0 && index < currentStep);
  });
}

backButton.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderStep();
  }
});

nextButton.addEventListener("click", () => {
  currentStep = currentStep === steps.length - 1 ? 0 : currentStep + 1;
  renderStep();
});
