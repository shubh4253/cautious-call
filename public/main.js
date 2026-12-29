"use strict";

const LANGUAGES = {
  "en-IN": "English (en-IN)",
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

const LOCAL_WARNINGS = {
  "en-IN": "Stop! This looks like a scam call. Do not share any OTP or UPI PIN. Hang up now.",
  "hi-IN": "सावधान! यह एक संदिग्ध स्कैम कॉल है। कृपया अपना OTP या UPI PIN बिल्कुल साझा न करें।",
  "mr-IN": "सावधान! हा संशयास्पद स्कॅम कॉल आहे. कृपया तुमचा OTP किंवा UPI PIN कोणाशीही शेअर करू नका.",
  "ta-IN": "எச்சரிக்கை! இது சந்தேகத்திற்கிடமான மோசடி அழைப்பு. உங்கள் OTP அல்லது UPI PIN-ஐ பகிர வேண்டாம்.",
  "te-IN": "జాగ్రత్త! ఇది అనుమానాస్పద స్కామ్ కాల్. దయచేసి మీ OTP లేదా UPI PIN ఎవరికీ చెప్పకండి.",
  "kn-IN": "ಎಚ್ಚರಿಕೆ! ಇದು ಅನುಮಾನಾಸ್ಪದ ಸ್ಕ್ಯಾಮ್ ಕರೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ OTP ಅಥವಾ UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
  "ml-IN": "ജാഗ്രത! ഇത് സംശയാസ്പദമായ തട്ടിപ്പ് കോളാണ്. ദയവായി OTP അല്ലെങ്കിൽ UPI PIN പങ്കുവെക്കരുത്.",
  "bn-IN": "সতর্ক থাকুন! এটি একটি সন্দেহজনক স্ক্যাম কল। দয়া করে আপনার OTP বা UPI PIN শেয়ার করবেন না।",
  "gu-IN": "સાવધાન! આ શંકાસ્પદ સ્કેમ કૉલ છે. કૃપા કરીને તમારો OTP અથવા UPI PIN શેર કરશો નહીં.",
  "pa-IN": "ਸਾਵਧਾਨ! ਇਹ ਸ਼ੱਕੀ ਸਕੈਮ ਕਾਲ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ OTP ਜਾਂ UPI PIN ਸਾਂਝਾ ਨਾ ਕਰੋ।",
  "od-IN": "ସତର୍କ ରୁହନ୍ତୁ! ଏହା ଏକ ସନ୍ଦେହଜନକ ସ୍କାମ କଲ୍। ଦୟାକରି ଆପଣଙ୍କର OTP କିମ୍ବା UPI PIN ଦିଅନ୍ତୁ ନାହିଁ।"
};

const UI_TRANSLATIONS = {
  "en-IN": {
    nav_shield: "Shield",
    nav_verify: "Verify Notice",
    nav_how: "How It Works",
    nav_help: "Help",
    hero_line1: "A Calm Voice",
    hero_line2: "Against Scam Calls",
    hero_sub: "Put a suspicious call on speakerphone. Sarvam AI listens in real time and speaks up in your mother tongue before you share an OTP or UPI PIN.",
    lang_label: "Language",
    activate_btn: "Activate Call Shield",
    back_home: "Back to home",
    call_1930: "Call 1930 Now"
  },
  "hi-IN": {
    nav_shield: "शील्ड",
    nav_verify: "नोटिस जांचें",
    nav_how: "कैसे काम करे",
    nav_help: "मदद",
    hero_line1: "एक शांत आवाज़",
    hero_line2: "स्कैम कॉल के खिलाफ",
    hero_sub: "संदिग्ध कॉल को स्पीकरफोन पर रखें। OTP या UPI PIN देने से पहले Sarvam AI आपकी भाषा में तुरंत चेतावनी देता है।",
    lang_label: "भाषा",
    activate_btn: "कॉल शील्ड चालू करें",
    back_home: "होम पर लौटें",
    call_1930: "अभी 1930 पर कॉल करें"
  },
  "mr-IN": {
    nav_shield: "शील्ड",
    nav_verify: "नोटीस तपासा",
    nav_how: "कसे चालते",
    nav_help: "मदत",
    hero_line1: "एक शांत आवाज",
    hero_line2: "स्कॅम कॉल विरुद्ध",
    hero_sub: "संशयास्पद कॉल स्पीकरफोनवर ठेवा. OTP किंवा UPI PIN देण्यापूर्वी Sarvam AI तुमच्या भाषेत लगेच सावध करतो.",
    lang_label: "भाषा",
    activate_btn: "कॉल शील्ड सुरू करा",
    back_home: "होमवर परत जा",
    call_1930: "आता 1930 वर कॉल करा"
  },
  "ta-IN": {
    nav_shield: "கவசம்",
    nav_verify: "நோட்டீஸ் சரிபார்",
    nav_how: "எப்படி செயல்படும்",
    nav_help: "உதவி",
    hero_line1: "ஒரு அமைதியான குரல்",
    hero_line2: "மோசடி அழைப்புகளுக்கு எதிராக",
    hero_sub: "சந்தேக அழைப்பை ஸ்பீக்கரில் போடுங்கள். OTP அல்லது UPI PIN பகிரும் முன் உங்கள் மொழியில் எச்சரிக்கை கிடைக்கும்.",
    lang_label: "மொழி",
    activate_btn: "கால் ஷீல்ட் தொடங்கு",
    back_home: "முகப்புக்குத் திரும்பு",
    call_1930: "இப்போது 1930 அழைக்க"
  },
  "te-IN": {
    nav_shield: "షీల్డ్",
    nav_verify: "నోటీస్ తనిఖీ",
    nav_how: "ఎలా పనిచేస్తుంది",
    nav_help: "సహాయం",
    hero_line1: "ఒక ప్రశాంత స్వరం",
    hero_line2: "స్కామ్ కాల్స్‌కు వ్యతిరేకంగా",
    hero_sub: "అనుమానాస్పద కాల్‌ను స్పీకర్‌లో పెట్టండి. OTP లేదా UPI PIN చెప్పే ముందే మీ భాషలో హెచ్చరిక వస్తుంది.",
    lang_label: "భాష",
    activate_btn: "కాల్ షీల్డ్ ఆన్ చేయండి",
    back_home: "హోమ్‌కు తిరిగి వెళ్ళండి",
    call_1930: "ఇప్పుడే 1930 కి కాల్ చేయండి"
  },
  "kn-IN": {
    nav_shield: "ಶೀಲ್ಡ್",
    nav_verify: "ನೋಟಿಸ್ ಪರಿಶೀಲಿಸಿ",
    nav_how: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    nav_help: "ಸಹಾಯ",
    hero_line1: "ಒಂದು ಶಾಂತ ಧ್ವನಿ",
    hero_line2: "ಸ್ಕ್ಯಾಮ್ ಕರೆಗಳ ವಿರುದ್ಧ",
    hero_sub: "ಅನುಮಾನಾಸ್ಪದ ಕರೆಯನ್ನು ಸ್ಪೀಕರ್‌ನಲ್ಲಿ ಇಡಿ. OTP ಅಥವಾ UPI PIN ನೀಡುವ ಮುನ್ನ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಎಚ್ಚರಿಕೆ ನೀಡುತ್ತದೆ.",
    lang_label: "ಭಾಷೆ",
    activate_btn: "ಕಾಲ್ ಶೀಲ್ಡ್ ಆನ್ ಮಾಡಿ",
    back_home: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    call_1930: "ಈಗಲೇ 1930 ಗೆ ಕರೆ ಮಾಡಿ"
  },
  "ml-IN": {
    nav_shield: "ഷീൽഡ്",
    nav_verify: "നോട്ടീസ് പരിശോധിക്കുക",
    nav_how: "എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    nav_help: "സഹായം",
    hero_line1: "ശാന്തമായ ഒരു ശബ്ദം",
    hero_line2: "തട്ടിപ്പ് കോളുകൾക്കെതിരെ",
    hero_sub: "സംശയാസ്പദമായ കോൾ സ്പീക്കറിൽ ഇടുക. OTP അല്ലെങ്കിൽ UPI PIN നൽകുന്നതിന് മുൻപ് നിങ്ങളുടെ ഭാഷയിൽ മുന്നറിയിപ്പ് ലഭിക്കും.",
    lang_label: "ഭാഷ",
    activate_btn: "കോൾ ഷീൽഡ് ഓൺ ചെയ്യുക",
    back_home: "ഹോമിലേക്ക് മടങ്ങുക",
    call_1930: "ഇപ്പോൾ 1930 വിളിക്കുക"
  },
  "bn-IN": {
    nav_shield: "শিল্ড",
    nav_verify: "নোটিশ যাচাই",
    nav_how: "কিভাবে কাজ করে",
    nav_help: "সাহায্য",
    hero_line1: "একটি শান্ত কণ্ঠস্বর",
    hero_line2: "স্ক্যাম কলের বিরুদ্ধে",
    hero_sub: "সন্দেহজনক কল স্পিকারফোনে রাখুন। OTP বা UPI PIN দেওয়ার আগেই আপনার ভাষায় সতর্কবার্তা পাবেন।",
    lang_label: "ভাষা",
    activate_btn: "কল শিল্ড চালু করুন",
    back_home: "হোমে ফিরে যান",
    call_1930: "এখনই 1930 কল করুন"
  },
  "gu-IN": {
    nav_shield: "શીલ્ડ",
    nav_verify: "નોટિસ તપાસો",
    nav_how: "કેવી રીતે કામ કરે છે",
    nav_help: "મદદ",
    hero_line1: "એક શાંત અવાજ",
    hero_line2: "સ્કેમ કૉલ્સ સામે",
    hero_sub: "શંકાસ્પદ કૉલ સ્પીકરફોન પર રાખો. OTP અથવા UPI PIN આપતા પહેલા તમારી ભાષામાં ચેતવણી મળશે.",
    lang_label: "ભાષા",
    activate_btn: "કૉલ શીલ્ડ ચાલુ કરો",
    back_home: "હોમ પર પાછા જાઓ",
    call_1930: "હમણાં 1930 પર કૉલ કરો"
  },
  "pa-IN": {
    nav_shield: "ਸ਼ੀਲਡ",
    nav_verify: "ਨੋਟਿਸ ਜਾਂਚੋ",
    nav_how: "ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    nav_help: "ਮਦਦ",
    hero_line1: "ਇੱਕ ਸ਼ਾਂਤ ਆਵਾਜ਼",
    hero_line2: "ਸਕੈਮ ਕਾਲਾਂ ਦੇ ਖਿਲਾਫ਼",
    hero_sub: "ਸ਼ੱਕੀ ਕਾਲ ਸਪੀਕਰਫੋਨ 'ਤੇ ਰੱਖੋ। OTP ਜਾਂ UPI PIN ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਚੇਤਾਵਨੀ ਮਿਲੇਗੀ।",
    lang_label: "ਭਾਸ਼ਾ",
    activate_btn: "ਕਾਲ ਸ਼ੀਲਡ ਚਾਲੂ ਕਰੋ",
    back_home: "ਹੋਮ 'ਤੇ ਵਾਪਸ ਜਾਓ",
    call_1930: "ਹੁਣੇ 1930 'ਤੇ ਕਾਲ ਕਰੋ"
  },
  "od-IN": {
    nav_shield: "ଶିଲ୍ଡ",
    nav_verify: "ନୋଟିସ୍ ଯାଞ୍ଚ",
    nav_how: "କିପରି କାମ କରେ",
    nav_help: "ସହାୟତା",
    hero_line1: "ଏକ ଶାନ୍ତ ସ୍ୱର",
    hero_line2: "ସ୍କାମ କଲ୍ ବିରୁଦ୍ଧରେ",
    hero_sub: "ସନ୍ଦେହଜନକ କଲ୍ ସ୍ପିକରଫୋନ୍‌ରେ ରଖନ୍ତୁ। OTP କିମ୍ବା UPI PIN ଦେବା ପୂର୍ବରୁ ଆପଣଙ୍କ ଭାଷାରେ ସତର୍କତା ମିଳିବ।",
    lang_label: "ଭାଷା",
    activate_btn: "କଲ୍ ଶିଲ୍ଡ ଚାଲୁ କରନ୍ତୁ",
    back_home: "ହୋମ୍‌କୁ ଫେରନ୍ତୁ",
    call_1930: "ଏବେ 1930 କଲ୍ କରନ୍ତୁ"
  }
};

const STORAGE_KEYS = {
  language: "cautiousCall.language",
  family: "cautiousCall.familyConfig"
};

const CHUNK_INTERVAL_MS = 5000;
const COOLDOWN_MS = 15000;
const API_TIMEOUT_MS = 60000;
const SCAN_TIMEOUT_MS = 45000;
const NOTICE_MAX_BYTES = 3 * 1024 * 1024;
const DEFAULT_WARNING_TEXT = "A calm native-language alert will play automatically if risk crosses 75%.";

const FALLBACK_KEYWORDS = [
  {
    cue: "Authority Impersonation",
    terms: ["rbi", "cbi", "police", "cyber cell", "bank officer", "customs", "trai", "warrant", "digital arrest", "aadhaar", "kyc", "court", "arrest"]
  },
  {
    cue: "Artificial Urgency",
    terms: ["urgent", "immediately", "right now", "block", "blocked", "suspend", "freeze", "5 minute", "2 minute", "abhi", "turant", "band ho jayega", "stay on video", "illegal", "parcel"]
  },
  {
    cue: "UPI PIN / OTP Ask",
    terms: ["otp", "upi pin", "pin", "cvv", "password", "verification deposit", "transfer", "anydesk", "teamviewer", "screen share", "daaliye", "bhejo"]
  }
];

function randomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function evaluateKeywordFallback(text, languageCode = state.language) {
  const normalized = (typeof text === "string" ? text : "").toLowerCase();
  const matchedCues = [];

  FALLBACK_KEYWORDS.forEach(({ cue, terms }) => {
    if (terms.some((term) => normalized.includes(term))) {
      matchedCues.push(cue);
    }
  });

  let riskScore;
  let riskLevel;
  if (matchedCues.length >= 2) {
    riskScore = randomIntInclusive(78, 97);
    riskLevel = "CRITICAL";
  } else if (matchedCues.length === 1) {
    riskScore = randomIntInclusive(44, 68);
    riskLevel = "WARNING";
  } else {
    riskScore = randomIntInclusive(5, 19);
    riskLevel = "SAFE";
  }

  const warningText =
    riskLevel === "CRITICAL"
      ? LOCAL_WARNINGS[languageCode] || LOCAL_WARNINGS["en-IN"]
      : riskLevel === "WARNING"
        ? "Caution: Suspicious pressure keywords detected. Verify independently before sharing anything."
        : null;

  return {
    transcript: text || "",
    english_translation: text || "",
    risk_score: riskScore,
    risk_level: riskLevel,
    cues: matchedCues,
    warning_text: warningText,
    warning_audio_base64: null,
    incident_report_1930: null,
    family_alert_sent: false,
    _fallback: true
  };
}

const state = {
  activeView: "shield",
  language: "en-IN",
  familyConfig: {
    name: "",
    chatId: "",
    verified: false,
    language: "en-IN",
    enabled: true
  },
  telegramPollTimerId: null,
  telegramPollAttempts: 0,
  telegramVerifyCode: "",
  sessionActive: false,
  mediaStream: null,
  activeRecorder: null,
  activeAudio: null,
  audioUnlocked: false,
  chunkTimerId: null,
  elapsedTimerId: null,
  sessionStartMs: 0,
  chunkCount: 0,
  lastAlertAt: 0,
  lastReport1930: "",
  lastWarningAudioBase64: null,
  transcriptHistory: "",
  englishTranscriptHistory: "",
  sessionRiskScore: 0,
  sessionCues: [],
  fullReportGenerated: false,
  isGeneratingReport: false,
  selectedNoticeFile: null,
  noticeThumbUrl: null,
  isScanningNotice: false,
  isDraftingNoticeReport: false,
  lastNoticeResult: null,
  lastNoticeReportText: "",
  scanStepTimerIds: [],
  toastTimerId: null
};

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_) { }
}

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
  els.cooldownChip = document.getElementById("cooldownChip");
  els.cooldownStatus = document.getElementById("cooldownStatus");
  els.listeningOrbIcon = document.getElementById("listeningOrbIcon");
  els.sessionStatusTitle = document.getElementById("sessionStatusTitle");
  els.sessionStatusSub = document.getElementById("sessionStatusSub");
  els.pipelineSteps = document.querySelectorAll(".pipe-step[data-stage]");
  els.alertBanner = document.getElementById("alertBanner");
  els.alertBannerText = document.getElementById("alertBannerText");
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
  els.familyAlertCard = document.getElementById("familyAlertCard");
  els.familySentTag = document.getElementById("familySentTag");
  els.familyCardBody = document.getElementById("familyCardBody");
  els.openFamilyModalInSessionBtn = document.getElementById("openFamilyModalInSessionBtn");
  els.reportCard = document.getElementById("reportCard");
  els.reportLocalSummary = document.getElementById("reportLocalSummary");
  els.report1930Text = document.getElementById("report1930Text");
  els.reportTimestamp = document.getElementById("reportTimestamp");
  els.generateReportBtn = document.getElementById("generateReportBtn");
  els.copyReportBtn = document.getElementById("copyReportBtn");
  els.copyHelpReportBtn = document.getElementById("copyHelpReportBtn");

  els.familyStatusText = document.getElementById("familyStatusText");
  els.openFamilyModalBtn = document.getElementById("openFamilyModalBtn");
  els.familyModal = document.getElementById("familyModal");
  els.familyForm = document.getElementById("familyForm");
  els.familyNameInput = document.getElementById("familyNameInput");
  els.familyChatIdInput = document.getElementById("familyChatIdInput");
  els.telegramVerifyBadge = document.getElementById("telegramVerifyBadge");
  els.verifyTelegramBtn = document.getElementById("verifyTelegramBtn");
  els.testTelegramBtn = document.getElementById("testTelegramBtn");
  els.telegramVerifyStatus = document.getElementById("telegramVerifyStatus");
  els.familyLangInput = document.getElementById("familyLangInput");
  els.familyEnabledInput = document.getElementById("familyEnabledInput");

  els.openDemoModalBtn = document.getElementById("openDemoModalBtn");
  els.demoModal = document.getElementById("demoModal");

  els.dropZone = document.getElementById("dropZone");
  els.noticeFileInput = document.getElementById("noticeFileInput");
  els.filePreviewCard = document.getElementById("filePreviewCard");
  els.fileThumbImg = document.getElementById("fileThumbImg");
  els.fileThumbIcon = document.getElementById("fileThumbIcon");
  els.selectedFileName = document.getElementById("selectedFileName");
  els.selectedFileSize = document.getElementById("selectedFileSize");
  els.clearFileBtn = document.getElementById("clearFileBtn");
  els.checkNoticeBtn = document.getElementById("checkNoticeBtn");
  els.verifyResultPanel = document.getElementById("verifyResultPanel");
  els.verifyDefaultState = document.getElementById("verifyDefaultState");
  els.verifyScanningState = document.getElementById("verifyScanningState");
  els.verifyScanningLabel = document.getElementById("verifyScanningLabel");
  els.scanStepOcr = document.getElementById("scanStepOcr");
  els.scanStepScore = document.getElementById("scanStepScore");
  els.scanStepTranslate = document.getElementById("scanStepTranslate");
  els.verifyResultState = document.getElementById("verifyResultState");
  els.verifyErrorState = document.getElementById("verifyErrorState");
  els.verifyErrorText = document.getElementById("verifyErrorText");
  els.retryNoticeScanBtn = document.getElementById("retryNoticeScanBtn");
  els.verifyDocType = document.getElementById("verifyDocType");
  els.verifyRiskBadge = document.getElementById("verifyRiskBadge");
  els.verifyRiskScore = document.getElementById("verifyRiskScore");
  els.verifyRiskProgressBar = document.getElementById("verifyRiskProgressBar");
  els.verifyRiskMeterFill = document.getElementById("verifyRiskMeterFill");
  els.verifyRedFlags = document.getElementById("verifyRedFlags");
  els.verifyVerdictLocal = document.getElementById("verifyVerdictLocal");
  els.verifyVerdictText = document.getElementById("verifyVerdictText");
  els.verifyRecommendedAction = document.getElementById("verifyRecommendedAction");
  els.verifyExtractedDetails = document.getElementById("verifyExtractedDetails");
  els.verifyExtractedSnippet = document.getElementById("verifyExtractedSnippet");
  els.verifyNoticeReportBox = document.getElementById("verifyNoticeReportBox");
  els.verifyNoticeReportLocal = document.getElementById("verifyNoticeReportLocal");
  els.verifyNoticeReportText = document.getElementById("verifyNoticeReportText");
  els.verifyNoticeReportMeta = document.getElementById("verifyNoticeReportMeta");
  els.copyNoticeReportBtn = document.getElementById("copyNoticeReportBtn");
  els.draftNoticeReportBtn = document.getElementById("draftNoticeReportBtn");
  els.verifyMeta = document.getElementById("verifyMeta");
  els.speakNoticeVerdictBtn = document.getElementById("speakNoticeVerdictBtn");
  els.copyNoticeEvidenceBtn = document.getElementById("copyNoticeEvidenceBtn");
  els.resetVerifyBtn = document.getElementById("resetVerifyBtn");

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

function applyUiTranslations(code) {
  const dict = UI_TRANSLATIONS[code] || UI_TRANSLATIONS["en-IN"];
  document.documentElement.setAttribute("lang", code.split("-")[0] || "en");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function syncLanguage(code, { notify = false } = {}) {
  const nextCode = LANGUAGES[code] ? code : "en-IN";
  const changed = state.language !== nextCode;
  state.language = nextCode;
  writeStorage(STORAGE_KEYS.language, nextCode);
  els.langSelects.forEach((select) => {
    select.value = nextCode;
  });
  applyUiTranslations(nextCode);
  if (els.sessionLangName) {
    els.sessionLangName.textContent = LANGUAGES[nextCode];
  }
  if (notify && changed && state.sessionActive) {
    showToast(`Warning language switched to ${LANGUAGES[nextCode]}.`);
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

  if (viewName !== "verify") {
    stopNoticeSpeech();
  }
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

function pauseBackgroundVideo() {
  if (els.bgVideo && !els.bgVideo.paused) {
    els.bgVideo.pause();
  }
}

function resumeBackgroundVideo() {
  if (!els.bgVideo) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  els.bgVideo.play().catch(() => { });
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function getSupportedAudioMimeType() {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read audio chunk."));
    reader.readAsDataURL(blob);
  });
}

function isCooldownActive() {
  return state.lastAlertAt > 0 && Date.now() - state.lastAlertAt < COOLDOWN_MS;
}

function updateCooldownChip() {
  if (!els.cooldownStatus) return;
  const active = isCooldownActive();
  if (els.cooldownChip) {
    els.cooldownChip.classList.toggle("is-alert", active);
  }
  if (!active) {
    els.cooldownStatus.textContent = "15s Cooldown: Ready";
    return;
  }
  const remaining = Math.ceil((COOLDOWN_MS - (Date.now() - state.lastAlertAt)) / 1000);
  els.cooldownStatus.textContent = `15s Cooldown: ${remaining}s`;
}

function formatReport1930(rawReport) {
  if (!rawReport) return "";
  if (typeof rawReport === "string") return rawReport.trim();
  if (typeof rawReport === "object") {
    const lines = [];
    if (rawReport.scam_type) lines.push(`Incident Category: ${rawReport.scam_type}`);
    if (typeof rawReport.risk_score === "number") lines.push(`Risk Score: ${rawReport.risk_score}/100`);
    if (Array.isArray(rawReport.detected_cues) && rawReport.detected_cues.length) {
      lines.push(`Detected Cues: ${rawReport.detected_cues.join(", ")}`);
    }
    if (rawReport.summary_en) lines.push(`Summary: ${rawReport.summary_en}`);
    if (rawReport.helpline || rawReport.portal) {
      lines.push(`Report: Call ${rawReport.helpline || "1930"} · ${rawReport.portal || "https://cybercrime.gov.in"}`);
    }
    return lines.join("\n").trim();
  }
  return "";
}

function resetSessionUI() {
  state.chunkCount = 0;
  state.lastAlertAt = 0;
  state.lastWarningAudioBase64 = null;
  state.transcriptHistory = "";
  state.englishTranscriptHistory = "";
  state.sessionRiskScore = 0;
  state.sessionCues = [];
  state.fullReportGenerated = false;
  state.isGeneratingReport = false;
  stopWarningAudio();

  if (els.familyAlertCard) els.familyAlertCard.classList.remove("is-sent");
  if (els.familySentTag) {
    els.familySentTag.textContent = "Standby";
    els.familySentTag.classList.remove("is-sent");
  }
  if (els.familyCardBody) {
    els.familyCardBody.textContent = "Notifies your trusted contact in their preferred language on CRITICAL threat.";
  }
  if (els.reportCard) els.reportCard.classList.remove("is-ready");
  if (els.reportLocalSummary) {
    els.reportLocalSummary.hidden = true;
    els.reportLocalSummary.textContent = "";
  }
  if (els.report1930Text) {
    els.report1930Text.textContent = "Structured NCRP/1930 cybercrime summary will appear here on high-risk calls.";
  }
  if (els.reportTimestamp) {
    els.reportTimestamp.hidden = true;
    els.reportTimestamp.textContent = "";
  }
  if (els.generateReportBtn) {
    els.generateReportBtn.disabled = true;
  }
  if (els.copyReportBtn) {
    els.copyReportBtn.disabled = true;
  }

  if (els.chunkCount) els.chunkCount.textContent = "Chunk #0";
  if (els.sessionTimer) els.sessionTimer.textContent = "00:00";
  updateCooldownChip();
  resetPipelineStrip();

  if (els.sessionView) {
    els.sessionView.classList.remove("is-critical", "is-warn");
    els.sessionView.classList.add("is-safe");
  }
  if (els.sessionStatusTitle) {
    els.sessionStatusTitle.textContent = "Listening on Speakerphone…";
  }
  if (els.sessionStatusSub) {
    els.sessionStatusSub.textContent = "Capturing 5-second audio windows for Saaras live transcription.";
  }
  if (els.listeningOrbIcon) {
    els.listeningOrbIcon.className = "fa-solid fa-shield-halved";
  }
  if (els.alertBanner) {
    els.alertBanner.hidden = true;
    els.alertBanner.classList.remove("is-warn");
  }
  if (els.warningText) {
    els.warningText.textContent = DEFAULT_WARNING_TEXT;
  }
  if (els.replayWarningBtn) {
    els.replayWarningBtn.disabled = true;
    els.replayWarningBtn.classList.remove("is-playing");
  }

  if (els.transcriptList) {
    els.transcriptList.innerHTML = "";
    if (els.transcriptEmpty) {
      els.transcriptEmpty.hidden = false;
      els.transcriptList.appendChild(els.transcriptEmpty);
    }
  }

  updateRiskUI({
    risk_score: 0,
    risk_level: "SAFE",
    cues: [],
    warning_text: null,
    warning_audio_base64: null,
    incident_report_1930: null,
    family_alert_sent: false
  });
}

function updatePipelineStrip(stageStates = {}) {
  if (!els.pipelineSteps || !els.pipelineSteps.length) return;
  const validClasses = ["is-active", "is-processing", "is-done", "is-alert"];
  els.pipelineSteps.forEach((step) => {
    const key = step.getAttribute("data-stage");
    step.classList.remove(...validClasses);
    const nextState = stageStates[key];
    if (nextState === "active") {
      step.classList.add("is-active");
    } else if (nextState === "processing") {
      step.classList.add("is-processing");
    } else if (nextState === "done") {
      step.classList.add("is-done");
    } else if (nextState === "alert") {
      step.classList.add("is-alert");
    }
  });
}

function resetPipelineStrip() {
  updatePipelineStrip({
    saaras: "active",
    prism: null,
    bulbul: null,
    mayura: null,
    sarvam105b: null
  });
}

function appendTranscriptItem(transcript, englishTranslation, chunkLabel, { isFallback = false } = {}) {
  if (!els.transcriptList || !transcript) return;
  if (els.transcriptEmpty) {
    els.transcriptEmpty.hidden = true;
  }

  const item = document.createElement("div");
  item.className = "transcript-item";

  const meta = document.createElement("div");
  meta.className = "transcript-meta";
  const labelWrap = document.createElement("span");
  labelWrap.textContent = chunkLabel;
  if (isFallback) {
    const tag = document.createElement("span");
    tag.className = "transcript-fallback-tag";
    tag.textContent = "fallback";
    labelWrap.appendChild(tag);
  }
  const timeEl = document.createElement("span");
  timeEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  meta.appendChild(labelWrap);
  meta.appendChild(timeEl);

  const mainText = document.createElement("p");
  mainText.className = "transcript-text";
  mainText.textContent = transcript;

  item.appendChild(meta);
  item.appendChild(mainText);

  if (englishTranslation && englishTranslation.trim() && englishTranslation.trim() !== transcript.trim()) {
    const transText = document.createElement("p");
    transText.className = "transcript-translation";
    transText.textContent = `EN: ${englishTranslation}`;
    item.appendChild(transText);
  }

  els.transcriptList.appendChild(item);
  els.transcriptList.scrollTop = els.transcriptList.scrollHeight;
}

function updateRiskUI(data) {
  const score = Math.max(0, Math.min(100, Number(data.risk_score) || 0));
  const rawLevel = typeof data.risk_level === "string" ? data.risk_level.trim().toUpperCase() : "";
  const level = rawLevel || (score >= 75 ? "CRITICAL" : score >= 40 ? "WARNING" : "SAFE");
  const isCritical = level === "CRITICAL" || level === "HIGH" || score >= 75;
  const isWarn = !isCritical && (level === "WARNING" || score >= 40);

  if (els.sessionView) {
    els.sessionView.classList.toggle("is-critical", isCritical);
    els.sessionView.classList.toggle("is-warn", isWarn);
    els.sessionView.classList.toggle("is-safe", !isCritical && !isWarn);
  }

  if (els.listeningOrbIcon) {
    els.listeningOrbIcon.className = isCritical
      ? "fa-solid fa-triangle-exclamation"
      : isWarn
        ? "fa-solid fa-circle-exclamation"
        : "fa-solid fa-shield-halved";
  }

  if (els.sessionStatusTitle && els.sessionStatusSub) {
    if (isCritical) {
      els.sessionStatusTitle.textContent = "CRITICAL SCAM DETECTED";
      els.sessionStatusSub.textContent = "Do NOT share your OTP, UPI PIN, or transfer money. End the call safely.";
    } else if (isWarn) {
      els.sessionStatusTitle.textContent = "Suspicious Patterns Detected";
      els.sessionStatusSub.textContent = "Stay alert and verify the caller independently before acting.";
    } else {
      els.sessionStatusTitle.textContent = "Listening on Speakerphone…";
      els.sessionStatusSub.textContent = "Capturing 5-second audio windows for Saaras live transcription.";
    }
  }

  if (els.alertBanner && els.alertBannerText) {
    if (isCritical || isWarn) {
      els.alertBanner.hidden = false;
      els.alertBanner.classList.toggle("is-warn", isWarn && !isCritical);
      els.alertBannerText.textContent =
        data.warning_text ||
        (isCritical
          ? "CRITICAL SCAM WARNING: Do NOT share your OTP or UPI PIN!"
          : "Caution: This call shows signs of pressure or urgency.");
    } else {
      els.alertBanner.hidden = true;
      els.alertBanner.classList.remove("is-warn");
    }
  }

  if (els.riskScoreValue) els.riskScoreValue.textContent = `${score}%`;
  if (els.riskMeterFill) els.riskMeterFill.style.width = `${score}%`;
  if (els.riskProgressBar) els.riskProgressBar.setAttribute("aria-valuenow", String(score));

  if (els.riskLevelBadge) {
    els.riskLevelBadge.textContent = level;
    els.riskLevelBadge.className = `risk-level-badge ${isCritical ? "is-critical" : isWarn ? "is-warn" : "is-safe"}`;
  }

  if (els.cueChips) {
    els.cueChips.innerHTML = "";
    const cues = Array.isArray(data.cues) ? data.cues : [];
    if (cues.length === 0) {
      const chip = document.createElement("span");
      chip.className = "cue-chip is-muted";
      chip.textContent = "No manipulation cues detected yet";
      els.cueChips.appendChild(chip);
    } else {
      cues.forEach((cue) => {
        const chip = document.createElement("span");
        chip.className = isWarn ? "cue-chip is-warn" : "cue-chip";
        const icon = document.createElement("i");
        icon.className = isCritical ? "fa-solid fa-triangle-exclamation" : "fa-solid fa-circle-info";
        icon.setAttribute("aria-hidden", "true");
        chip.appendChild(icon);
        chip.appendChild(document.createTextNode(cue));
        els.cueChips.appendChild(chip);
      });
    }
  }

  if (data.transcript || score > 0 || isCritical || isWarn) {
    updatePipelineStrip({
      saaras: "done",
      prism: isCritical ? "alert" : isWarn ? "processing" : "done",
      bulbul: data.warning_audio_base64 || isCritical ? "alert" : null,
      mayura: data.family_alert_sent ? "done" : isCritical ? "processing" : null,
      sarvam105b: data.incident_report_1930 || data.report_1930 ? "done" : isCritical ? "processing" : null
    });
  }

  if (data.warning_text && els.warningText) {
    els.warningText.textContent = data.warning_text;
  }

  if (data.warning_audio_base64) {
    state.lastWarningAudioBase64 = data.warning_audio_base64;
    if (els.replayWarningBtn) els.replayWarningBtn.disabled = false;
    if (!isCooldownActive()) {
      state.lastAlertAt = Date.now();
      updateCooldownChip();
      playWarningAudio(data.warning_audio_base64);
    }
  }

  if (data.transcript) {
    state.transcriptHistory = state.transcriptHistory
      ? (state.transcriptHistory.includes(data.transcript) ? state.transcriptHistory : `${state.transcriptHistory} ${data.transcript}`.trim())
      : data.transcript;
  }
  const translatedLine = data.english_translation || data.english_transcript;
  if (translatedLine) {
    state.englishTranscriptHistory = state.englishTranscriptHistory
      ? (state.englishTranscriptHistory.includes(translatedLine) ? state.englishTranscriptHistory : `${state.englishTranscriptHistory} ${translatedLine}`.trim())
      : translatedLine;
  }
  if (score > state.sessionRiskScore) state.sessionRiskScore = score;
  if (Array.isArray(data.cues) && data.cues.length) {
    state.sessionCues = Array.from(new Set([...state.sessionCues, ...data.cues]));
  }
  if (els.generateReportBtn && (state.transcriptHistory || state.englishTranscriptHistory) && (isCritical || isWarn)) {
    els.generateReportBtn.disabled = state.isGeneratingReport;
  }

  if (data.family_alert_sent && els.familySentTag && els.familyCardBody) {
    const sentAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    els.familySentTag.textContent = "Alert Sent";
    els.familySentTag.classList.add("is-sent");
    if (els.familyAlertCard) els.familyAlertCard.classList.add("is-sent");
    const contact = state.familyConfig.name || "Trusted contact";
    els.familyCardBody.textContent = `Telegram alert sent to ${contact} (${state.familyConfig.language}) at ${sentAt}.`;
  }

  const rawReport = data.incident_report_1930 || data.report_1930;
  const formattedReport = formatReport1930(rawReport);
  if (formattedReport && els.report1930Text && !state.fullReportGenerated) {
    state.lastReport1930 = formattedReport;
    els.report1930Text.textContent = formattedReport;
    if (els.reportCard) els.reportCard.classList.add("is-ready");
    if (rawReport && typeof rawReport === "object" && rawReport.timestamp_ist && els.reportTimestamp) {
      els.reportTimestamp.hidden = false;
      els.reportTimestamp.textContent = `Logged ${rawReport.timestamp_ist} IST`;
    }
    if (els.copyReportBtn) els.copyReportBtn.disabled = false;
    if (els.copyHelpReportBtn) els.copyHelpReportBtn.disabled = false;
  }

  if (isCritical && !state.fullReportGenerated && !state.isGeneratingReport && (state.englishTranscriptHistory || state.transcriptHistory)) {
    generateFullReport1930();
  }
}

async function generateFullReport1930() {
  if (state.isGeneratingReport) return;
  const englishText = state.englishTranscriptHistory || state.transcriptHistory;
  if (!englishText) {
    showToast("No transcript yet to build a 1930 report.");
    return;
  }

  state.isGeneratingReport = true;
  if (els.generateReportBtn) {
    els.generateReportBtn.disabled = true;
    els.generateReportBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Generating…';
  }
  updatePipelineStrip({
    saaras: "done",
    prism: state.sessionRiskScore >= 70 ? "alert" : "done",
    bulbul: state.lastWarningAudioBase64 ? "alert" : null,
    mayura: "processing",
    sarvam105b: "processing"
  });

  try {
    const response = await fetch("/api/generate-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        transcript: state.transcriptHistory,
        english_transcript: englishText,
        cues: state.sessionCues,
        risk_score: state.sessionRiskScore,
        language_code: state.language,
        caller_number: "Unknown",
        caller_claim: state.sessionCues[0] || "Unknown"
      })
    });
    if (!response.ok) {
      throw new Error(`Report API returned ${response.status}`);
    }
    const data = await response.json();
    if (data.summary_local && els.reportLocalSummary) {
      els.reportLocalSummary.hidden = false;
      els.reportLocalSummary.textContent = data.summary_local;
    }
    if (data.report_text_en && els.report1930Text) {
      state.lastReport1930 = data.report_text_en;
      state.fullReportGenerated = true;
      els.report1930Text.textContent = data.report_text_en;
      if (els.reportCard) els.reportCard.classList.add("is-ready");
      if (els.copyReportBtn) els.copyReportBtn.disabled = false;
      if (els.copyHelpReportBtn) els.copyHelpReportBtn.disabled = false;
    }
    if ((data.incident_category || data.generated_at_ist) && els.reportTimestamp) {
      els.reportTimestamp.hidden = false;
      const parts = [];
      if (data.incident_category) parts.push(data.incident_category);
      parts.push("Sarvam 105B + Mayura");
      if (data.generated_at_ist) parts.push(`${data.generated_at_ist} IST`);
      els.reportTimestamp.textContent = parts.join(" · ");
    }
    updatePipelineStrip({
      saaras: "done",
      prism: state.sessionRiskScore >= 70 ? "alert" : "done",
      bulbul: state.lastWarningAudioBase64 ? "alert" : null,
      mayura: "done",
      sarvam105b: "done"
    });
    showToast("Full 1930 incident brief ready.");
  } catch (err) {
    console.warn("generate-report unavailable:", err.message);
    showToast("Could not generate full 1930 brief right now — tap Generate Full Brief to retry.");
  } finally {
    state.isGeneratingReport = false;
    if (els.generateReportBtn) {
      els.generateReportBtn.disabled = false;
      els.generateReportBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Generate Full Brief';
    }
  }
}

function unlockAudioPlayback() {
  if (state.audioUnlocked) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => { });
      }
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    }
    state.audioUnlocked = true;
  } catch (_) { }
}

function setReplayButtonPlaying(isPlaying) {
  if (!els.replayWarningBtn) return;
  els.replayWarningBtn.classList.toggle("is-playing", isPlaying);
  els.replayWarningBtn.innerHTML = isPlaying
    ? '<i class="fa-solid fa-volume-high fa-fade" aria-hidden="true"></i> Playing…'
    : '<i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Replay Warning';
}

function stopWarningAudio() {
  if (state.activeAudio) {
    try {
      state.activeAudio.pause();
      state.activeAudio.currentTime = 0;
    } catch (_) { }
    state.activeAudio = null;
  }
  setReplayButtonPlaying(false);
}

function getAudioDataUri(base64Audio) {
  if (base64Audio.startsWith("data:")) return base64Audio;
  const trimmed = base64Audio.trim();
  const mime = trimmed.startsWith("UklGR") ? "audio/wav" : "audio/mp3";
  return `data:${mime};base64,${trimmed}`;
}

function playWarningAudio(base64Audio) {
  if (!base64Audio) return;
  stopWarningAudio();
  const audio = new Audio(getAudioDataUri(base64Audio));
  state.activeAudio = audio;
  setReplayButtonPlaying(true);

  audio.addEventListener("ended", () => {
    if (state.activeAudio === audio) {
      state.activeAudio = null;
      setReplayButtonPlaying(false);
    }
  });
  audio.addEventListener("error", () => {
    if (state.activeAudio === audio) {
      state.activeAudio = null;
      setReplayButtonPlaying(false);
    }
  });

  audio.play().catch((err) => {
    setReplayButtonPlaying(false);
    if (state.activeAudio === audio) {
      state.activeAudio = null;
    }
    showToast('Spoken alert ready — tap "Replay Warning" to play it aloud.');
    console.warn("Audio playback blocked:", err.message);
  });
}

async function sendChunkToApi(payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch("/api/analyze-chunk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const msg = errData?.error?.message || errData?.error || `API returned ${response.status}`;
      showToast(`Shield API error (${response.status}): ${msg}`);
      return null;
    }
    return await response.json();
  } catch (err) {
    if (err && err.name === "AbortError") {
      showToast("Backend took over 1 minute — running local keyword fallback check.");
      return { _timedOut: true };
    }
    showToast("Unable to reach /api/analyze-chunk.");
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

function recordNextAudioWindow() {
  if (!state.sessionActive || !state.mediaStream) return;
  const mimeType = getSupportedAudioMimeType();
  const chunks = [];
  let recorder;

  try {
    recorder = mimeType
      ? new MediaRecorder(state.mediaStream, { mimeType })
      : new MediaRecorder(state.mediaStream);
  } catch (err) {
    showToast("Audio recording failed in this browser.");
    stopShieldSession();
    return;
  }

  state.activeRecorder = recorder;

  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size > 0) {
      chunks.push(event.data);
    }
  };

  recorder.onstop = async () => {
    if (!state.sessionActive) return;
    const blob = new Blob(chunks, { type: mimeType || "audio/webm" });
    state.chunkCount += 1;
    const currentChunk = state.chunkCount;
    if (els.chunkCount) {
      els.chunkCount.textContent = `Chunk #${currentChunk}`;
    }

    if (blob.size > 0) {
      try {
        const audioBase64 = await blobToBase64(blob);
        const cleanMimeType = (blob.type || mimeType || "audio/webm").split(";")[0].trim().toLowerCase() || "audio/webm";
        updatePipelineStrip({
          saaras: "processing",
          prism: null,
          bulbul: null,
          mayura: null,
          sarvam105b: null
        });
        const result = await sendChunkToApi({
          audio_base64: audioBase64,
          mime_type: cleanMimeType,
          language_code: state.language,
          family_language_code: state.familyConfig.language || "en-IN",
          family_chat_id: state.familyConfig.chatId || undefined,
          family_alerts_enabled: state.familyConfig.enabled !== false,
          cooldown_active: isCooldownActive()
        });
        if (result && state.sessionActive) {
          if (result._timedOut) {
            const fallbackResult = evaluateKeywordFallback(
              state.transcriptHistory || "",
              state.language
            );
            appendTranscriptItem(
              "Audio window timed out after 1 min — scored locally using keyword fallback.",
              "",
              `Window #${currentChunk}`,
              { isFallback: true }
            );
            updateRiskUI(fallbackResult);
          } else {
            const translated = result.english_translation || result.english_transcript;
            if (result.transcript) {
              state.transcriptHistory = `${state.transcriptHistory || ""} ${result.transcript}`.trim();
              appendTranscriptItem(result.transcript, translated, `Window #${currentChunk}`);
            }
            updateRiskUI(result);
          }
        }
      } catch (err) {
        console.warn("Chunk processing error:", err);
      }
    }

    if (state.sessionActive) {
      recordNextAudioWindow();
    }
  };

  recorder.start();
  clearTimeout(state.chunkTimerId);
  state.chunkTimerId = setTimeout(() => {
    if (recorder.state === "recording") {
      recorder.stop();
    }
  }, CHUNK_INTERVAL_MS);
}

function getMicErrorMessage(err) {
  const name = err?.name || "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Microphone permission was blocked. Tap the lock/site icon in your browser bar, allow Microphone, then try again.";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "No microphone was found on this device. You can still use 1-Click Demo Scenarios to test Call Shield.";
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return "Your microphone is busy in another app. Close other voice recorders and tap Activate Call Shield again.";
  }
  if (name === "SecurityError") {
    return "Microphone access requires a secure HTTPS page. Open the live Vercel link and try again.";
  }
  return "Could not access the microphone. Allow mic permission in browser settings or try 1-Click Demo Scenarios.";
}

async function startShieldSession({ skipMic = false } = {}) {
  switchView("shield");
  pauseBackgroundVideo();
  unlockAudioPlayback();

  if (!skipMic) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("This browser does not support live microphone listening. Try Chrome or Safari, or use Demo Scenarios.", 5200);
      resumeBackgroundVideo();
      return;
    }
    if (typeof MediaRecorder === "undefined") {
      showToast("Live audio recording is not supported in this browser. Try Chrome or Safari, or use Demo Scenarios.", 5200);
      resumeBackgroundVideo();
      return;
    }
    try {
      state.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      showToast(getMicErrorMessage(err), 5600);
      resumeBackgroundVideo();
      return;
    }
  }

  state.sessionActive = true;
  state.sessionStartMs = Date.now();
  resetSessionUI();

  if (els.homeHero) els.homeHero.hidden = true;
  if (els.sessionView) els.sessionView.hidden = false;

  clearInterval(state.elapsedTimerId);
  state.elapsedTimerId = setInterval(() => {
    if (els.sessionTimer) {
      els.sessionTimer.textContent = formatDuration(Date.now() - state.sessionStartMs);
    }
    updateCooldownChip();
  }, 1000);

  if (!skipMic) {
    recordNextAudioWindow();
  }
}

function stopShieldSession() {
  state.sessionActive = false;
  clearTimeout(state.chunkTimerId);
  clearInterval(state.elapsedTimerId);
  stopWarningAudio();

  if (state.activeRecorder && state.activeRecorder.state === "recording") {
    try {
      state.activeRecorder.stop();
    } catch (_) { }
  }
  state.activeRecorder = null;

  if (state.mediaStream) {
    state.mediaStream.getTracks().forEach((track) => track.stop());
    state.mediaStream = null;
  }

  if (els.sessionView) els.sessionView.hidden = true;
  if (els.homeHero) els.homeHero.hidden = false;
  resumeBackgroundVideo();
}

const DEMO_SCRIPTS = {
  kyc: {
    transcript: "Sir, aapka Bank KYC block ho gaya hai. 5 minute mein UPI PIN daaliye.",
    english_translation: "Sir, your Bank KYC is blocked. Enter your UPI PIN in 5 minutes."
  },
  arrest: {
    transcript: "This is CBI Cyber Cell. A parcel with illegal items is in your Aadhaar name. Stay on video.",
    english_translation: "This is CBI Cyber Cell. A parcel with illegal items is in your Aadhaar name. Stay on video."
  },
  safe: {
    transcript: "Maa, main ghar aa raha hoon. Sabzi aur doodh leke aau kya?",
    english_translation: "Mom, I am coming home. Should I bring vegetables and milk?"
  }
};

function persistFamilyConfig() {
  writeStorage(STORAGE_KEYS.family, JSON.stringify(state.familyConfig));
}

function loadFamilyConfig() {
  try {
    const raw = readStorage(STORAGE_KEYS.family);
    if (raw) {
      const parsed = JSON.parse(raw);
      const chatId = String(parsed.chatId || "").trim();
      state.familyConfig = {
        name: parsed.name || "",
        chatId,
        verified: Boolean(parsed.verified && chatId),
        language: parsed.language || "en-IN",
        enabled: parsed.enabled !== false
      };
    }
  } catch (_) { }
  renderFamilyStatus();
}

function renderFamilyStatus() {
  if (!els.familyStatusText) return;
  if (!state.familyConfig.enabled) {
    els.familyStatusText.textContent = "Trusted family Telegram alert: Paused";
    return;
  }
  const who = state.familyConfig.name ? `${state.familyConfig.name} · ` : "";
  const verifiedText = state.familyConfig.chatId && state.familyConfig.verified
    ? "Verified"
    : state.familyConfig.chatId
      ? "Linked"
      : "Ready";
  els.familyStatusText.textContent = `Trusted family Telegram alert: ${who}${verifiedText}`;
}

function setTelegramBadge(mode, text) {
  if (!els.telegramVerifyBadge) return;
  els.telegramVerifyBadge.classList.remove("is-pending", "is-verified");
  if (mode === "pending" || mode === "verified") {
    els.telegramVerifyBadge.classList.add(`is-${mode}`);
  }
  els.telegramVerifyBadge.textContent = text;
}

function updateTelegramVerifyUI(statusText) {
  const hasId = Boolean((els.familyChatIdInput?.value || state.familyConfig.chatId || "").trim());
  const isVerified = Boolean(
    hasId &&
    state.familyConfig.verified &&
    (els.familyChatIdInput?.value || "").trim() === state.familyConfig.chatId
  );
  if (isVerified) {
    setTelegramBadge("verified", "Verified ✓");
  } else if (hasId) {
    setTelegramBadge("", "Unverified");
  } else {
    setTelegramBadge("", "Not verified");
  }
  if (statusText && els.telegramVerifyStatus) {
    els.telegramVerifyStatus.textContent = statusText;
  }
}

function stopTelegramVerificationPolling() {
  clearInterval(state.telegramPollTimerId);
  state.telegramPollTimerId = null;
  state.telegramPollAttempts = 0;
  if (els.verifyTelegramBtn) {
    els.verifyTelegramBtn.disabled = false;
    els.verifyTelegramBtn.innerHTML = '<i class="fa-brands fa-telegram" aria-hidden="true"></i> Open Telegram Bot &amp; Verify';
  }
}

async function checkTelegramVerificationOnce() {
  if (!state.telegramVerifyCode) return false;
  try {
    const res = await fetch("/api/verify-telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "check",
        code: state.telegramVerifyCode,
        contact_name: (els.familyNameInput?.value || state.familyConfig.name || "").trim()
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      stopTelegramVerificationPolling();
      setTelegramBadge("", "Error");
      if (els.telegramVerifyStatus) {
        els.telegramVerifyStatus.textContent = data.error || "Could not verify with Telegram bot.";
      }
      return false;
    }
    if (data.verified && data.chat_id) {
      stopTelegramVerificationPolling();
      state.familyConfig.chatId = String(data.chat_id);
      state.familyConfig.verified = true;
      if (!state.familyConfig.name && data.first_name) {
        state.familyConfig.name = data.first_name;
        if (els.familyNameInput && !els.familyNameInput.value.trim()) {
          els.familyNameInput.value = data.first_name;
        }
      }
      if (els.familyChatIdInput) els.familyChatIdInput.value = String(data.chat_id);
      persistFamilyConfig();
      renderFamilyStatus();
      updateTelegramVerifyUI(
        `Verified! Linked to Chat ID ${data.chat_id}${data.first_name ? ` (${data.first_name})` : ""} and sent a confirmation message in Telegram.`
      );
      showToast("Telegram bot verified & saved!");
      return true;
    }
    return false;
  } catch (err) {
    stopTelegramVerificationPolling();
    if (els.telegramVerifyStatus) {
      els.telegramVerifyStatus.textContent = "Network error while checking Telegram verification. Please try again.";
    }
    return false;
  }
}

async function startTelegramVerification() {
  stopTelegramVerificationPolling();
  const code = `cc_${Math.random().toString(36).slice(2, 10)}`;
  state.telegramVerifyCode = code;

  if (els.verifyTelegramBtn) {
    els.verifyTelegramBtn.disabled = true;
    els.verifyTelegramBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Opening Telegram…';
  }
  setTelegramBadge("pending", "Connecting…");

  try {
    const infoRes = await fetch("/api/verify-telegram");
    const info = await infoRes.json().catch(() => ({}));
    if (!infoRes.ok || !info.ok || !info.bot_url) {
      throw new Error(info.error || "Could not load Telegram bot link.");
    }

    const deepLink = `${info.bot_url}?start=${encodeURIComponent(code)}`;
    window.open(deepLink, "_blank", "noopener,noreferrer");

    setTelegramBadge("pending", "Waiting for Start…");
    if (els.verifyTelegramBtn) {
      els.verifyTelegramBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Waiting for Telegram Start…';
    }
    if (els.telegramVerifyStatus) {
      els.telegramVerifyStatus.textContent = `Telegram opened (@${info.bot_username}). Tap START in Telegram — this page will detect and save your Chat ID automatically.`;
    }

    state.telegramPollAttempts = 0;
    state.telegramPollTimerId = setInterval(async () => {
      state.telegramPollAttempts += 1;
      const done = await checkTelegramVerificationOnce();
      if (!done && state.telegramPollAttempts >= 24) {
        stopTelegramVerificationPolling();
        setTelegramBadge("pending", "Timed out");
        if (els.telegramVerifyStatus) {
          els.telegramVerifyStatus.textContent = "Did not detect Start yet. Tap Open Telegram Bot & Verify again, or paste your numeric Chat ID and hit Send Test Ping.";
        }
      }
    }, 2500);
  } catch (err) {
    stopTelegramVerificationPolling();
    setTelegramBadge("", "Not verified");
    const msg = err?.message || "Could not open Telegram verifier.";
    if (els.telegramVerifyStatus) els.telegramVerifyStatus.textContent = msg;
    showToast(msg);
  }
}

async function sendTelegramTestPing() {
  const manualId = (els.familyChatIdInput?.value || "").trim();
  if (els.testTelegramBtn) {
    els.testTelegramBtn.disabled = true;
    els.testTelegramBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
  }
  try {
    const res = await fetch("/api/verify-telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "test",
        chat_id: manualId || undefined,
        contact_name: (els.familyNameInput?.value || state.familyConfig.name || "").trim()
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      setTelegramBadge("", "Unverified");
      if (els.telegramVerifyStatus) {
        els.telegramVerifyStatus.textContent = data.error || "Test ping failed. Open the bot in Telegram and tap Start first.";
      }
      showToast(data.error || "Telegram test ping failed.");
      return;
    }
    state.familyConfig.chatId = String(data.chat_id || manualId);
    state.familyConfig.verified = true;
    if (els.familyChatIdInput && data.chat_id) els.familyChatIdInput.value = String(data.chat_id);
    persistFamilyConfig();
    renderFamilyStatus();
    updateTelegramVerifyUI(`Verified! Test ping delivered to Chat ID ${state.familyConfig.chatId}.`);
    showToast("Test alert sent to Telegram!");
  } catch (_) {
    showToast("Network error while sending Telegram test ping.");
  } finally {
    if (els.testTelegramBtn) {
      els.testTelegramBtn.disabled = false;
      els.testTelegramBtn.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Test Ping';
    }
  }
}

async function runSimulatedLine(scriptKey = "kyc") {
  const sample = DEMO_SCRIPTS[scriptKey] || DEMO_SCRIPTS.kyc;
  state.chunkCount += 1;
  const currentChunk = state.chunkCount;
  if (els.chunkCount) {
    els.chunkCount.textContent = `Chunk #${currentChunk}`;
  }

  updatePipelineStrip({
    saaras: "processing",
    prism: "processing",
    bulbul: null,
    mayura: null,
    sarvam105b: null
  });
  const result = await sendChunkToApi({
    text_override: sample.english_translation || sample.transcript,
    demo_script_text: sample.transcript,
    language_code: state.language,
    family_language_code: state.familyConfig.language || "en-IN",
    family_chat_id: state.familyConfig.chatId || undefined,
    family_alerts_enabled: state.familyConfig.enabled !== false,
    cooldown_active: isCooldownActive()
  });

  if (result && result._timedOut) {
    const fallbackResult = evaluateKeywordFallback(
      `${sample.transcript} ${sample.english_translation}`,
      state.language
    );
    fallbackResult.transcript = sample.transcript;
    fallbackResult.english_translation = sample.english_translation;
    appendTranscriptItem(sample.transcript, sample.english_translation, `Simulated #${currentChunk}`, { isFallback: true });
    updateRiskUI(fallbackResult);
  } else if (result && (result.transcript || typeof result.risk_score === "number")) {
    appendTranscriptItem(
      result.transcript || sample.transcript,
      result.english_translation || result.english_transcript || sample.english_translation,
      `Simulated #${currentChunk}`
    );
    updateRiskUI({
      ...result,
      transcript: result.transcript || sample.transcript,
      english_translation: result.english_translation || result.english_transcript || sample.english_translation
    });
  } else {
    const fallbackResult = evaluateKeywordFallback(
      `${sample.transcript} ${sample.english_translation}`,
      state.language
    );
    fallbackResult.transcript = sample.transcript;
    fallbackResult.english_translation = sample.english_translation;
    appendTranscriptItem(sample.transcript, sample.english_translation, `Preview #${currentChunk}`, { isFallback: true });
    updateRiskUI(fallbackResult);
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function revokeNoticeThumb() {
  if (state.noticeThumbUrl) {
    try {
      URL.revokeObjectURL(state.noticeThumbUrl);
    } catch (_) { }
    state.noticeThumbUrl = null;
  }
  if (els.fileThumbImg) {
    els.fileThumbImg.removeAttribute("src");
    els.fileThumbImg.hidden = true;
  }
  if (els.fileThumbIcon) {
    els.fileThumbIcon.className = "fa-regular fa-file-lines";
    els.fileThumbIcon.hidden = false;
  }
}

function stopNoticeSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) { }
  }
  if (els.speakNoticeVerdictBtn) {
    els.speakNoticeVerdictBtn.classList.remove("is-playing");
    els.speakNoticeVerdictBtn.innerHTML = '<i class="fa-solid fa-volume-high" aria-hidden="true"></i> Speak Warning Aloud';
  }
}

function resetVerifyPanel() {
  stopNoticeSpeech();
  state.lastNoticeResult = null;
  state.lastNoticeReportText = "";
  if (els.verifyResultPanel) {
    els.verifyResultPanel.classList.remove("is-critical", "is-warn", "is-safe");
  }
  if (els.verifyScanningState) els.verifyScanningState.hidden = true;
  if (els.verifyResultState) els.verifyResultState.hidden = true;
  if (els.verifyErrorState) els.verifyErrorState.hidden = true;
  if (els.verifyErrorText) els.verifyErrorText.textContent = "";
  if (els.verifyDefaultState) els.verifyDefaultState.hidden = false;
  if (els.verifyRedFlags) els.verifyRedFlags.innerHTML = "";
  if (els.verifyVerdictLocal) {
    els.verifyVerdictLocal.hidden = true;
    els.verifyVerdictLocal.textContent = "";
  }
  if (els.verifyRecommendedAction) {
    els.verifyRecommendedAction.hidden = true;
    els.verifyRecommendedAction.textContent = "";
  }
  if (els.verifyExtractedDetails) {
    els.verifyExtractedDetails.open = false;
  }
  if (els.verifyNoticeReportBox) {
    els.verifyNoticeReportBox.hidden = true;
  }
  if (els.verifyNoticeReportLocal) {
    els.verifyNoticeReportLocal.hidden = true;
    els.verifyNoticeReportLocal.textContent = "";
  }
  if (els.verifyNoticeReportText) els.verifyNoticeReportText.textContent = "";
  if (els.verifyNoticeReportMeta) {
    els.verifyNoticeReportMeta.hidden = true;
    els.verifyNoticeReportMeta.textContent = "";
  }
  if (els.copyNoticeReportBtn) els.copyNoticeReportBtn.disabled = true;
  if (els.verifyMeta) {
    els.verifyMeta.hidden = true;
    els.verifyMeta.textContent = "";
  }
}

function renderNoticeVerdict(data) {
  if (!data) return;
  state.lastNoticeResult = data;

  const score = Math.max(0, Math.min(100, Number(data.risk_score) || 0));
  const rawLevel = typeof data.risk_level === "string" ? data.risk_level.trim().toUpperCase() : "";
  const level = rawLevel || (score >= 70 ? "HIGH" : score >= 40 ? "WARNING" : "SAFE");
  const isCritical = level === "HIGH" || level === "CRITICAL" || score >= 70;
  const isWarn = !isCritical && (level === "WARNING" || score >= 40);

  if (els.verifyDefaultState) els.verifyDefaultState.hidden = true;
  if (els.verifyScanningState) els.verifyScanningState.hidden = true;
  if (els.verifyResultState) els.verifyResultState.hidden = false;

  if (els.verifyResultPanel) {
    els.verifyResultPanel.classList.toggle("is-critical", isCritical);
    els.verifyResultPanel.classList.toggle("is-warn", isWarn);
    els.verifyResultPanel.classList.toggle("is-safe", !isCritical && !isWarn);
  }

  if (els.verifyDocType) {
    els.verifyDocType.textContent = data.document_type || "Suspicious Notice";
  }

  if (els.verifyRiskBadge) {
    els.verifyRiskBadge.textContent = level;
    els.verifyRiskBadge.className = `risk-level-badge ${isCritical ? "is-critical" : isWarn ? "is-warn" : "is-safe"}`;
  }

  if (els.verifyRiskScore) els.verifyRiskScore.textContent = `${score}%`;
  if (els.verifyRiskMeterFill) els.verifyRiskMeterFill.style.width = `${score}%`;
  if (els.verifyRiskProgressBar) els.verifyRiskProgressBar.setAttribute("aria-valuenow", String(score));

  if (els.verifyRedFlags) {
    els.verifyRedFlags.innerHTML = "";
    const flags = Array.isArray(data.red_flags) && data.red_flags.length
      ? data.red_flags
      : Array.isArray(data.cues)
        ? data.cues
        : [];
    if (flags.length === 0) {
      const chip = document.createElement("span");
      chip.className = "cue-chip is-muted";
      chip.textContent = "No strong scam indicators flagged";
      els.verifyRedFlags.appendChild(chip);
    } else {
      flags.forEach((flag) => {
        const chip = document.createElement("span");
        chip.className = isWarn ? "cue-chip is-warn" : isCritical ? "cue-chip" : "cue-chip is-muted";
        const icon = document.createElement("i");
        icon.className = isCritical ? "fa-solid fa-triangle-exclamation" : "fa-solid fa-circle-info";
        icon.setAttribute("aria-hidden", "true");
        chip.appendChild(icon);
        chip.appendChild(document.createTextNode(String(flag)));
        els.verifyRedFlags.appendChild(chip);
      });
    }
  }

  const localText = typeof data.verdict_local === "string" ? data.verdict_local.trim() : "";
  const englishText = typeof data.verdict_en === "string" ? data.verdict_en.trim() : "";
  if (els.verifyVerdictLocal) {
    if (localText && localText !== englishText) {
      els.verifyVerdictLocal.hidden = false;
      els.verifyVerdictLocal.textContent = localText;
    } else {
      els.verifyVerdictLocal.hidden = true;
      els.verifyVerdictLocal.textContent = "";
    }
  }

  if (els.verifyVerdictText) {
    els.verifyVerdictText.textContent = englishText || localText || "Notice scan completed.";
  }

  if (els.verifyRecommendedAction) {
    const action = typeof data.recommended_action === "string" ? data.recommended_action.trim() : "";
    if (action) {
      els.verifyRecommendedAction.hidden = false;
      els.verifyRecommendedAction.textContent = `Next step: ${action}`;
    } else {
      els.verifyRecommendedAction.hidden = true;
      els.verifyRecommendedAction.textContent = "";
    }
  }

  if (els.verifyExtractedSnippet) {
    els.verifyExtractedSnippet.textContent = data.extracted_text || "No readable text snippet returned.";
  }

  if (els.verifyMeta) {
    const parts = [];
    if (data.job_id) parts.push(`Job ${data.job_id}`);
    if (data.language_code) parts.push(LANGUAGES[data.language_code] || data.language_code);
    if (data._sample) parts.push("Sample preview");
    if (parts.length) {
      els.verifyMeta.hidden = false;
      els.verifyMeta.textContent = parts.join(" · ");
    } else {
      els.verifyMeta.hidden = true;
      els.verifyMeta.textContent = "";
    }
  }
}

function buildNoticeEvidenceText(data) {
  if (!data) return "";
  const lines = [
    "LIVE SCAM-CALL SHIELD — NOTICE EVIDENCE FOR 1930 / NCRP",
    `Document Type: ${data.document_type || "Suspicious Notice"}`,
    `Risk Score: ${Math.max(0, Math.min(100, Number(data.risk_score) || 0))}/100 (${data.risk_level || "UNKNOWN"})`
  ];
  const flags = Array.isArray(data.red_flags) ? data.red_flags : Array.isArray(data.cues) ? data.cues : [];
  if (flags.length) {
    lines.push(`Red Flags: ${flags.join(", ")}`);
  }
  if (data.verdict_en) lines.push(`Verdict: ${data.verdict_en}`);
  if (data.recommended_action) lines.push(`Recommended Action: ${data.recommended_action}`);
  if (data.extracted_text) lines.push(`Extracted Text:\n${data.extracted_text}`);
  if (data.job_id) lines.push(`Document AI Job ID: ${data.job_id}`);
  lines.push("Report: Call 1930 · https://cybercrime.gov.in");
  return lines.join("\n");
}

function speakNoticeVerdict() {
  const data = state.lastNoticeResult;
  if (!data) {
    showToast("Scan a notice first to hear the spoken verdict.");
    return;
  }

  if (data.warning_audio_base64) {
    playWarningAudio(data.warning_audio_base64);
    return;
  }

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    showToast("Spoken playback is not supported in this browser.");
    return;
  }

  if (els.speakNoticeVerdictBtn?.classList.contains("is-playing")) {
    stopNoticeSpeech();
    return;
  }

  const textToSpeak = data.verdict_local || data.verdict_en || LOCAL_WARNINGS[state.language] || "";
  if (!textToSpeak) return;

  stopNoticeSpeech();
  const utterance = new SpeechSynthesisUtterance(textToSpeak);
  utterance.lang = data.language_code || state.language || "en-IN";
  utterance.rate = 0.96;

  if (els.speakNoticeVerdictBtn) {
    els.speakNoticeVerdictBtn.classList.add("is-playing");
    els.speakNoticeVerdictBtn.innerHTML = '<i class="fa-solid fa-stop" aria-hidden="true"></i> Stop Warning';
  }

  utterance.onend = () => stopNoticeSpeech();
  utterance.onerror = () => {
    stopNoticeSpeech();
    showToast("Could not play spoken verdict on this device.");
  };

  try {
    window.speechSynthesis.speak(utterance);
  } catch (_) {
    stopNoticeSpeech();
    showToast("Could not play spoken verdict on this device.");
  }
}

function setNoticeFile(file) {
  if (!file) return;
  const normalizedType = String(file.type || "").toLowerCase().trim();
  const allowed = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];
  const extAllowed = /\.(pdf|png|jpe?g)$/i.test(file.name || "");
  if (!allowed.includes(normalizedType) && !extAllowed) {
    showToast("Please upload a PNG, JPG, or PDF file.");
    return;
  }
  if (file.size === 0) {
    showToast("Selected file is empty.");
    return;
  }
  if (file.size > NOTICE_MAX_BYTES) {
    showToast("File exceeds the 3 MB limit for Document AI scanning.");
    return;
  }
  revokeNoticeThumb();
  state.selectedNoticeFile = file;
  if (els.selectedFileName) els.selectedFileName.textContent = file.name;
  if (els.selectedFileSize) els.selectedFileSize.textContent = formatBytes(file.size);

  if (normalizedType.startsWith("image/") && els.fileThumbImg && els.fileThumbIcon) {
    try {
      state.noticeThumbUrl = URL.createObjectURL(file);
      els.fileThumbImg.src = state.noticeThumbUrl;
      els.fileThumbImg.hidden = false;
      els.fileThumbIcon.hidden = true;
    } catch (_) {
      els.fileThumbIcon.className = "fa-regular fa-image";
      els.fileThumbIcon.hidden = false;
    }
  } else if (els.fileThumbIcon) {
    els.fileThumbIcon.className = normalizedType === "application/pdf"
      ? "fa-regular fa-file-pdf"
      : "fa-regular fa-file-lines";
    els.fileThumbIcon.hidden = false;
  }

  if (els.filePreviewCard) els.filePreviewCard.hidden = false;
  resetVerifyPanel();
}

function clearNoticeFile() {
  revokeNoticeThumb();
  state.selectedNoticeFile = null;
  if (els.noticeFileInput) els.noticeFileInput.value = "";
  if (els.filePreviewCard) els.filePreviewCard.hidden = true;
  resetVerifyPanel();
}

function clearScanStepTimers() {
  state.scanStepTimerIds.forEach((id) => clearTimeout(id));
  state.scanStepTimerIds = [];
}

function setScanStepStates(ocr, score, translate) {
  const apply = (el, mode) => {
    if (!el) return;
    el.classList.remove("is-active", "is-done");
    if (mode === "active" || mode === "done") el.classList.add(`is-${mode}`);
  };
  apply(els.scanStepOcr, ocr);
  apply(els.scanStepScore, score);
  apply(els.scanStepTranslate, translate);
}

function startVerifyScanning(labelText = "Scanning document with Sarvam Document AI & 105B…") {
  clearScanStepTimers();
  state.isScanningNotice = true;
  if (els.verifyResultPanel) {
    els.verifyResultPanel.classList.remove("is-critical", "is-warn", "is-safe");
  }
  if (els.verifyDefaultState) els.verifyDefaultState.hidden = true;
  if (els.verifyResultState) els.verifyResultState.hidden = true;
  if (els.verifyErrorState) els.verifyErrorState.hidden = true;
  if (els.verifyScanningState) els.verifyScanningState.hidden = false;
  if (els.verifyScanningLabel) els.verifyScanningLabel.textContent = labelText;
  if (els.checkNoticeBtn) {
    els.checkNoticeBtn.disabled = true;
    els.checkNoticeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Scanning notice…';
  }
  setScanStepStates("active", null, null);
  state.scanStepTimerIds.push(
    setTimeout(() => setScanStepStates("done", "active", null), 2200),
    setTimeout(() => setScanStepStates("done", "done", "active"), 5200)
  );
}

function stopVerifyScanning() {
  clearScanStepTimers();
  state.isScanningNotice = false;
  if (els.verifyScanningState) els.verifyScanningState.hidden = true;
  if (els.checkNoticeBtn) {
    els.checkNoticeBtn.disabled = false;
    els.checkNoticeBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass-chart" aria-hidden="true"></i> Check this notice';
  }
}

const SAMPLE_NOTICES = {
  rbi: {
    job_id: "sample-rbi-kyc",
    document_type: "Fake RBI KYC Freeze Notice",
    risk_score: 94,
    risk_level: "HIGH",
    red_flags: ["Spoofed RBI Authority", "2-Hour Freeze Threat", "UPI PIN Demand", "WhatsApp Delivery"],
    verdict_en: "Fake RBI KYC Notice detected. The Reserve Bank of India never freezes individual bank accounts via WhatsApp or asks citizens to verify their UPI PIN.",
    recommended_action: "Do not click any link or share your UPI PIN or OTP. Report the sender number to 1930 or cybercrime.gov.in.",
    extracted_text: "RESERVE BANK OF INDIA — URGENT KYC SUSPENSION NOTICE\nRef: RBI/KYC/2026/4409\nYour linked savings account will be frozen within 2 hours due to incomplete KYC. Verify your UPI PIN immediately via the official agent on WhatsApp."
  },
  warrant: {
    job_id: "sample-digital-arrest",
    document_type: "Fake Digital Arrest Warrant",
    risk_score: 98,
    risk_level: "HIGH",
    red_flags: ["Fake CBI / Police Warrant", "Digital Arrest Coercion", "Security Deposit Demand", "Video Interrogation Threat"],
    verdict_en: "Fake Digital Arrest Warrant detected. Police, CBI, and Courts never issue arrest warrants over WhatsApp or demand security deposits during video calls.",
    recommended_action: "Disconnect the call immediately and do not transfer any money. Verify with your local police station and report on 1930.",
    extracted_text: "CBI CYBER CELL — ARREST WARRANT #8821\nNotice under Money Laundering Act: Stay on WhatsApp video call for mandatory Digital Arrest verification and transfer the refundable security deposit immediately to avoid arrest."
  }
};

function runSampleNotice(kind) {
  if (state.isScanningNotice) return;
  const template = SAMPLE_NOTICES[kind] || SAMPLE_NOTICES.rbi;
  unlockAudioPlayback();
  startVerifyScanning("Running Document AI + 105B sample preview…");
  clearScanStepTimers();
  state.scanStepTimerIds.push(
    setTimeout(() => setScanStepStates("done", "active", null), 380),
    setTimeout(() => setScanStepStates("done", "done", "active"), 760),
    setTimeout(() => {
      stopVerifyScanning();
      renderNoticeVerdict({
        ...template,
        verdict_local: LOCAL_WARNINGS[state.language] || LOCAL_WARNINGS["en-IN"],
        language_code: state.language,
        _sample: true
      });
      showToast(`${template.document_type} flagged (${template.risk_score}% risk).`);
    }, 1150)
  );
}

function getNoticeMimeType(file) {
  const raw = String(file?.type || "").toLowerCase().trim();
  if (["application/pdf", "image/png", "image/jpeg", "image/jpg"].includes(raw)) return raw;
  const name = String(file?.name || "").toLowerCase();
  if (name.endsWith(".pdf")) return "application/pdf";
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
  return "application/pdf";
}

async function scanNoticeWithApi(file) {
  if (!file || state.isScanningNotice) return;
  unlockAudioPlayback();
  startVerifyScanning("Uploading to Sarvam Document AI & analyzing with 105B…");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), SCAN_TIMEOUT_MS);

  try {
    const fileBase64 = await blobToBase64(file);
    const response = await fetch("/api/scan-notice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file_base64: fileBase64,
        filename: file.name || "notice.pdf",
        mime_type: getNoticeMimeType(file),
        language_code: state.language
      }),
      signal: controller.signal
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const msg = data?.error?.message || data?.error || `Scan API returned ${response.status}`;
      throw new Error(msg);
    }

    stopVerifyScanning();
    renderNoticeVerdict(data);
    showToast("Notice scan complete.");
  } catch (err) {
    stopVerifyScanning();
    resetVerifyPanel();
    const msg = err && err.name === "AbortError"
      ? "Document AI scan timed out — try a smaller screenshot or retry."
      : `Notice scan failed: ${err?.message || "Unable to reach /api/scan-notice."}`;
    if (els.verifyDefaultState) els.verifyDefaultState.hidden = true;
    if (els.verifyErrorState) els.verifyErrorState.hidden = false;
    if (els.verifyErrorText) els.verifyErrorText.textContent = msg;
    showToast(msg);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function draftNoticeReport1930() {
  const data = state.lastNoticeResult;
  if (!data || state.isDraftingNoticeReport) return;

  const extractedText = typeof data.extracted_text === "string" ? data.extracted_text.trim() : "";
  if (!extractedText) {
    showToast("No extracted notice text available to draft a 1930 report.");
    return;
  }

  state.isDraftingNoticeReport = true;
  if (els.draftNoticeReportBtn) {
    els.draftNoticeReportBtn.disabled = true;
    els.draftNoticeReportBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Drafting report…';
  }

  try {
    const flags = Array.isArray(data.red_flags)
      ? data.red_flags
      : Array.isArray(data.cues)
        ? data.cues
        : [];
    const response = await fetch("/api/generate-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        transcript: extractedText,
        english_transcript: extractedText,
        cues: flags,
        risk_score: Math.max(0, Math.min(100, Number(data.risk_score) || 0)),
        language_code: data.language_code || state.language,
        caller_number: "WhatsApp Notice",
        caller_claim: data.document_type || "Suspicious Notice"
      })
    });
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData?.error || `Report API returned ${response.status}`);
    }
    const report = await response.json();
    if (els.verifyNoticeReportBox) els.verifyNoticeReportBox.hidden = false;
    if (report.summary_local && els.verifyNoticeReportLocal) {
      els.verifyNoticeReportLocal.hidden = false;
      els.verifyNoticeReportLocal.textContent = report.summary_local;
    }
    if (report.report_text_en && els.verifyNoticeReportText) {
      state.lastNoticeReportText = report.report_text_en;
      state.lastReport1930 = report.report_text_en;
      els.verifyNoticeReportText.textContent = report.report_text_en;
      if (els.copyNoticeReportBtn) els.copyNoticeReportBtn.disabled = false;
      if (els.copyHelpReportBtn) els.copyHelpReportBtn.disabled = false;
    }
    if ((report.incident_category || report.generated_at_ist) && els.verifyNoticeReportMeta) {
      els.verifyNoticeReportMeta.hidden = false;
      const parts = [];
      if (report.incident_category) parts.push(report.incident_category);
      parts.push("Sarvam 105B + Mayura");
      if (report.generated_at_ist) parts.push(`${report.generated_at_ist} IST`);
      els.verifyNoticeReportMeta.textContent = parts.join(" · ");
    }
    showToast("1930 report drafted from notice.");
  } catch (err) {
    showToast(`Could not draft 1930 report: ${err?.message || "Please retry."}`);
  } finally {
    state.isDraftingNoticeReport = false;
    if (els.draftNoticeReportBtn) {
      els.draftNoticeReportBtn.disabled = false;
      els.draftNoticeReportBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> Draft 1930 Report from Notice';
    }
  }
}

async function copyText(text, label) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard.`);
  } catch (_) {
    showToast("Unable to copy automatically. Please copy manually.");
  }
}

function bindEvents() {
  els.navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav");
      if (target) switchView(target);
    });
  });

  els.langSelects.forEach((select) => {
    select.addEventListener("change", (e) => {
      syncLanguage(e.target.value, { notify: true });
    });
  });

  if (els.burgerBtn && els.mobileOverlay) {
    els.burgerBtn.addEventListener("click", () => {
      const isOpen = !els.mobileOverlay.hidden;
      setMobileMenuOpen(!isOpen);
    });
    els.mobileOverlay.addEventListener("click", (e) => {
      if (e.target === els.mobileOverlay) closeMobileMenu();
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMobileMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  if (els.activateShieldBtn) {
    els.activateShieldBtn.addEventListener("click", () => startShieldSession());
  }
  if (els.backHomeBtn) {
    els.backHomeBtn.addEventListener("click", () => stopShieldSession());
  }
  if (els.replayWarningBtn) {
    els.replayWarningBtn.addEventListener("click", () => playWarningAudio(state.lastWarningAudioBase64));
  }
  if (els.simulateLineBtn) {
    els.simulateLineBtn.addEventListener("click", () => runSimulatedLine("kyc"));
  }

  const openFamilyModal = () => {
    if (!els.familyModal) return;
    if (els.familyNameInput) els.familyNameInput.value = state.familyConfig.name;
    if (els.familyChatIdInput) els.familyChatIdInput.value = state.familyConfig.chatId || "";
    if (els.familyLangInput) els.familyLangInput.value = state.familyConfig.language;
    if (els.familyEnabledInput) els.familyEnabledInput.checked = state.familyConfig.enabled;
    updateTelegramVerifyUI();
    els.familyModal.showModal();
  };

  if (els.familyModal) {
    els.familyModal.addEventListener("close", stopTelegramVerificationPolling);
  }
  if (els.familyChatIdInput) {
    els.familyChatIdInput.addEventListener("input", () => updateTelegramVerifyUI());
  }
  if (els.verifyTelegramBtn) {
    els.verifyTelegramBtn.addEventListener("click", startTelegramVerification);
  }
  if (els.testTelegramBtn) {
    els.testTelegramBtn.addEventListener("click", sendTelegramTestPing);
  }

  if (els.openFamilyModalBtn) {
    els.openFamilyModalBtn.addEventListener("click", openFamilyModal);
  }
  if (els.openFamilyModalInSessionBtn) {
    els.openFamilyModalInSessionBtn.addEventListener("click", openFamilyModal);
  }
  if (els.generateReportBtn) {
    els.generateReportBtn.addEventListener("click", () => generateFullReport1930());
  }

  if (els.familyForm) {
    els.familyForm.addEventListener("submit", () => {
      const nextChatId = (els.familyChatIdInput?.value || "").trim();
      const keptVerified = Boolean(
        nextChatId &&
        state.familyConfig.verified &&
        nextChatId === state.familyConfig.chatId
      );
      state.familyConfig = {
        name: (els.familyNameInput?.value || "").trim(),
        chatId: nextChatId,
        verified: keptVerified,
        language: els.familyLangInput?.value || "en-IN",
        enabled: Boolean(els.familyEnabledInput?.checked)
      };
      persistFamilyConfig();
      renderFamilyStatus();
      showToast("Trusted family contact saved.");
    });
  }

  if (els.openDemoModalBtn && els.demoModal) {
    els.openDemoModalBtn.addEventListener("click", () => els.demoModal.showModal());
  }

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialogId = btn.getAttribute("data-close-dialog");
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      if (dialog && dialog.open) dialog.close();
    });
  });

  document.querySelectorAll("dialog.app-dialog").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog && dialog.open) dialog.close();
    });
  });

  document.querySelectorAll("[data-demo]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-demo");
      if (els.demoModal && els.demoModal.open) els.demoModal.close();
      await startShieldSession({ skipMic: true });
      await runSimulatedLine(key);
    });
  });

  if (els.dropZone && els.noticeFileInput) {
    els.dropZone.addEventListener("click", () => els.noticeFileInput.click());
    els.dropZone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        els.noticeFileInput.click();
      }
    });
    els.dropZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      els.dropZone.classList.add("is-dragover");
    });
    els.dropZone.addEventListener("dragleave", () => {
      els.dropZone.classList.remove("is-dragover");
    });
    els.dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      els.dropZone.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) setNoticeFile(file);
    });
    els.noticeFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) setNoticeFile(file);
    });
  }

  if (els.clearFileBtn) {
    els.clearFileBtn.addEventListener("click", clearNoticeFile);
  }

  if (els.checkNoticeBtn) {
    els.checkNoticeBtn.addEventListener("click", () => {
      if (!state.selectedNoticeFile) {
        showToast("Select a notice image/PDF or choose a sample notice first.");
        return;
      }
      scanNoticeWithApi(state.selectedNoticeFile);
    });
  }

  document.querySelectorAll(".sample-notice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.getAttribute("data-sample");
      runSampleNotice(kind);
    });
  });

  if (els.retryNoticeScanBtn) {
    els.retryNoticeScanBtn.addEventListener("click", () => {
      if (state.selectedNoticeFile) {
        scanNoticeWithApi(state.selectedNoticeFile);
      } else {
        resetVerifyPanel();
      }
    });
  }

  if (els.draftNoticeReportBtn) {
    els.draftNoticeReportBtn.addEventListener("click", draftNoticeReport1930);
  }

  if (els.copyNoticeReportBtn) {
    els.copyNoticeReportBtn.addEventListener("click", () => {
      copyText(state.lastNoticeReportText || state.lastReport1930, "1930 notice report");
    });
  }

  if (els.speakNoticeVerdictBtn) {
    els.speakNoticeVerdictBtn.addEventListener("click", speakNoticeVerdict);
  }

  if (els.copyNoticeEvidenceBtn) {
    els.copyNoticeEvidenceBtn.addEventListener("click", () => {
      const evidence = buildNoticeEvidenceText(state.lastNoticeResult);
      if (!evidence) {
        showToast("Scan a notice first to copy 1930 evidence.");
        return;
      }
      copyText(evidence, "Notice 1930 evidence");
    });
  }

  if (els.resetVerifyBtn) {
    els.resetVerifyBtn.addEventListener("click", () => {
      clearNoticeFile();
      showToast("Ready for the next notice.");
    });
  }

  if (els.copyReportBtn) {
    els.copyReportBtn.addEventListener("click", () => copyText(state.lastReport1930, "1930 incident brief"));
  }
  window.addEventListener("offline", () => {
    showToast("You are offline. Live AI checks need internet — if pressured, hang up and call 1930.", 5200);
  });

  window.addEventListener("online", () => {
    showToast("Back online. Live scam protection is ready.");
  });

  window.addEventListener("pagehide", () => {
    stopNoticeSpeech();
    stopTelegramVerificationPolling();
    clearScanStepTimers();
    revokeNoticeThumb();
    if (state.sessionActive) {
      stopShieldSession();
    } else {
      stopWarningAudio();
    }
  });

  if (els.copyHelpReportBtn) {
    els.copyHelpReportBtn.addEventListener("click", () => copyText(state.lastReport1930, "1930 incident brief"));
  }
}

function init() {
  cacheElements();
  initBackgroundVideo();
  const savedLang = readStorage(STORAGE_KEYS.language) || "en-IN";
  syncLanguage(savedLang);
  loadFamilyConfig();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
