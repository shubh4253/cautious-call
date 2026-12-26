"use strict";

const LANGUAGES = {
  "hi-IN": "Hindi (hi-IN)",
  "mr-IN": "Marathi (mr-IN)",
  "ta-IN": "Tamil (ta-IN)",
  "te-IN": "Telugu (te-IN)",
  "kn-IN": "Kannada (kn-IN)",
  "ml-IN": "Malayalam (ml-IN)",
  "bn-IN": "Bengali (bn-IN)",
  "gu-IN": "Gujarati (gu-IN)",
  "pa-IN": "Punjabi (pa-IN)",
  "od-IN": "Odia (od-IN)"
};

const STORAGE_KEYS = {
  language: "cautiousCall.language",
  family: "cautiousCall.familyConfig"
};

const CHUNK_INTERVAL_MS = 5000;
const COOLDOWN_MS = 15000;

const state = {
  activeView: "shield",
  language: "hi-IN",
  familyConfig: {
    name: "",
    language: "en-IN",
    enabled: true
  },
  sessionActive: false,
  mediaStream: null,
  activeRecorder: null,
  chunkTimerId: null,
  elapsedTimerId: null,
  sessionStartMs: 0,
  chunkCount: 0,
  lastAlertAt: 0,
  lastReport1930: "",
  lastWarningAudioBase64: null,
  selectedNoticeFile: null,
  toastTimerId: null
};

const els = {};

function cacheElements() {
  els.bgVideo = document.getElementById("bgVideo");
  els.navLinks = document.querySelectorAll("[data-nav]");
  els.views = {
    shield: document.getElementById("view-shield"),
    verify: document.getElementById("view-verify"),
    how: document.getElementById("view-how"),
    help: document.getElementById("view-help")
  };
  els.langSelects = document.querySelectorAll("[data-lang-sync]");
  els.burgerBtn = document.getElementById("burgerBtn");
  els.mobileOverlay = document.getElementById("mobileOverlay");

  els.homeHero = document.getElementById("homeHero");
  els.sessionView = document.getElementById("sessionView");
  els.activateShieldBtn = document.getElementById("activateShieldBtn");
  els.backHomeBtn = document.getElementById("backHomeBtn");
  els.sessionLangName = document.getElementById("sessionLangName");
  els.sessionTimer = document.getElementById("sessionTimer");
  els.chunkCount = document.getElementById("chunkCount");
  els.cooldownStatus = document.getElementById("cooldownStatus");
  els.sessionStatusTitle = document.getElementById("sessionStatusTitle");
  els.sessionStatusSub = document.getElementById("sessionStatusSub");
  els.transcriptList = document.getElementById("transcriptList");
  els.transcriptEmpty = document.getElementById("transcriptEmpty");
  els.simulateLineBtn = document.getElementById("simulateLineBtn");

  els.riskScoreValue = document.getElementById("riskScoreValue");
  els.riskLevelBadge = document.getElementById("riskLevelBadge");
  els.riskMeterFill = document.getElementById("riskMeterFill");
  els.riskProgressBar = document.getElementById("riskProgressBar");
  els.cueChips = document.getElementById("cueChips");
  els.warningText = document.getElementById("warningText");
  els.replayWarningBtn = document.getElementById("replayWarningBtn");
  els.familySentTag = document.getElementById("familySentTag");
  els.familyCardBody = document.getElementById("familyCardBody");
  els.report1930Text = document.getElementById("report1930Text");
  els.copyReportBtn = document.getElementById("copyReportBtn");
  els.copyHelpReportBtn = document.getElementById("copyHelpReportBtn");

  els.familyStatusText = document.getElementById("familyStatusText");
  els.openFamilyModalBtn = document.getElementById("openFamilyModalBtn");
  els.familyModal = document.getElementById("familyModal");
  els.familyForm = document.getElementById("familyForm");
  els.familyNameInput = document.getElementById("familyNameInput");
  els.familyLangInput = document.getElementById("familyLangInput");
  els.familyEnabledInput = document.getElementById("familyEnabledInput");

  els.openDemoModalBtn = document.getElementById("openDemoModalBtn");
  els.demoModal = document.getElementById("demoModal");

  els.dropZone = document.getElementById("dropZone");
  els.noticeFileInput = document.getElementById("noticeFileInput");
  els.filePreviewCard = document.getElementById("filePreviewCard");
  els.selectedFileName = document.getElementById("selectedFileName");
  els.selectedFileSize = document.getElementById("selectedFileSize");
  els.clearFileBtn = document.getElementById("clearFileBtn");
  els.checkNoticeBtn = document.getElementById("checkNoticeBtn");
  els.verifyDefaultState = document.getElementById("verifyDefaultState");
  els.verifyScanningState = document.getElementById("verifyScanningState");
  els.verifyResultState = document.getElementById("verifyResultState");
  els.verifyVerdictText = document.getElementById("verifyVerdictText");
  els.verifyExtractedSnippet = document.getElementById("verifyExtractedSnippet");

  els.toast = document.getElementById("toast");
}

function showToast(message, durationMs = 3400) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(state.toastTimerId);
  state.toastTimerId = setTimeout(() => {
    els.toast.hidden = true;
  }, durationMs);
}

function syncLanguage(code) {
  const nextCode = LANGUAGES[code] ? code : "hi-IN";
  state.language = nextCode;
  localStorage.setItem(STORAGE_KEYS.language, nextCode);
  els.langSelects.forEach((select) => {
    select.value = nextCode;
  });
  if (els.sessionLangName) {
    els.sessionLangName.textContent = LANGUAGES[nextCode];
  }
}

function switchView(viewName) {
  if (!els.views[viewName]) return;
  state.activeView = viewName;

  Object.entries(els.views).forEach(([key, section]) => {
    const isTarget = key === viewName;
    section.hidden = !isTarget;
    section.classList.toggle("is-active", isTarget);
  });

  els.navLinks.forEach((btn) => {
    const target = btn.getAttribute("data-nav");
    const isMatch = target === viewName;
    if (btn.classList.contains("nav-link") || btn.classList.contains("mobile-nav-link")) {
      btn.classList.toggle("is-active", isMatch);
      if (isMatch) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
  });

  closeMobileMenu();
}

function setMobileMenuOpen(isOpen) {
  if (!els.mobileOverlay || !els.burgerBtn) return;
  els.mobileOverlay.hidden = !isOpen;
  els.burgerBtn.classList.toggle("is-open", isOpen);
  els.burgerBtn.setAttribute("aria-expanded", String(isOpen));
  const icon = els.burgerBtn.querySelector("i");
  if (icon) {
    icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }
}

function closeMobileMenu() {
  setMobileMenuOpen(false);
}

function initBackgroundVideo() {
  if (!els.bgVideo) return;
  els.bgVideo.addEventListener("error", () => {
    els.bgVideo.classList.add("is-hidden");
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.bgVideo.pause();
    els.bgVideo.classList.add("is-hidden");
  }
}
