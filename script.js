const screenIds = [
  "tiktok-screen",
  "share-menu",
  "recipe-loading",
  "recipe-summary",
];

const screens = screenIds.reduce((acc, id) => {
  const el = document.getElementById(id);
  if (el) {
    acc[id] = el;
  }
  return acc;
}, {});

const shareButton = document.getElementById("share-button");
const recipeAppButton = document.getElementById("recipe-app-button");
const cancelShare = document.getElementById("cancel-share");
const backToTikTok = document.getElementById("back-to-tiktok");

let loadingTimeout = null;

const recipeSummaryScreen = document.getElementById("recipe-summary");
const summaryNav = recipeSummaryScreen?.querySelector(".recipe-nav");
const summaryNavButtons = summaryNav
  ? Array.from(summaryNav.querySelectorAll(".nav-item"))
  : [];
const recipeSections = recipeSummaryScreen
  ? Array.from(recipeSummaryScreen.querySelectorAll(".recipe-section"))
  : [];

const setActiveRecipeSection = (target = "discover") => {
  const sectionToShow = target || "discover";

  recipeSections.forEach((section) => {
    const matches = section.dataset.section === sectionToShow;
    section.classList.toggle("recipe-section-hidden", !matches);
  });

  summaryNavButtons.forEach((button) => {
    const matches = button.dataset.target === sectionToShow;
    button.classList.toggle("nav-item-active", matches);
  });
};

const showScreen = (id) => {
  Object.entries(screens).forEach(([screenId, element]) => {
    if (screenId === id) {
      element.classList.remove("screen-hidden");
    } else {
      element.classList.add("screen-hidden");
    }
  });

  if (id === "recipe-summary") {
    setActiveRecipeSection("discover");
  }
};

shareButton?.addEventListener("click", () => {
  showScreen("share-menu");
});

recipeAppButton?.addEventListener("click", () => {
  showScreen("recipe-loading");

  // Ensure we clear any prior timeout in case the user jumps back quickly.
  if (loadingTimeout) {
    clearTimeout(loadingTimeout);
  }

  loadingTimeout = setTimeout(() => {
    showScreen("recipe-summary");
  }, 2000);
});

cancelShare?.addEventListener("click", () => {
  showScreen("tiktok-screen");
});

backToTikTok?.addEventListener("click", () => {
  showScreen("tiktok-screen");
});

summaryNavButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    if (!target) {
      return;
    }
    setActiveRecipeSection(target);
  });
});

setActiveRecipeSection("discover");
