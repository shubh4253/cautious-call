export const WARNING_MESSAGES = {
  'hi-IN': 'रुकिए! यह एक स्कैम कॉल हो सकती है। कृपया कोई भी OTP या UPI पिन साझा न करें। अभी फोन काट दें।',
  'mr-IN': 'थांबा! हा एक स्कॅम कॉल असू शकतो. कृपया कोणताही OTP किंवा UPI पिन शेअर करू नका. आत्ताच फोन ठेवा.',
  'ta-IN': 'நிறுத்துங்கள்! இது ஒரு மோசடி அழைப்பாக இருக்கலாம். தயவுசெய்து OTP அல்லது UPI பின் எதையும் பகிர வேண்டாம். உடனே அழைப்பைத் துண்டிக்கவும்.',
  'te-IN': 'ఆగండి! ఇది స్కామ్ కాల్ కావచ్చు. దయచేసి ఎలాంటి OTP లేదా UPI పిన్ షేర్ చేయకండి. వెంటనే ఫోన్ పెట్టేయండి.',
  'kn-IN': 'ನಿಲ್ಲಿಸಿ! ಇದು ವಂಚನೆಯ ಕರೆಯಾಗಿರಬಹುದು. ದಯವಿಟ್ಟು ಯಾವುದೇ OTP ಅಥವಾ UPI ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ.',
  'ml-IN': 'നിർത്തൂ! ഇതൊരു തട്ടിപ്പ് കോളായിരിക്കാം. ദയവായി OTP അല്ലെങ്കിൽ UPI പിൻ പങ്കിടരുത്. ഉടൻ ഫോൺ കട്ട് ചെയ്യുക.',
  'bn-IN': 'থামুন! এটি একটি স্ক্যাম কল হতে পারে। দয়া করে কোনো OTP বা UPI পিন শেয়ার করবেন না। এখনই ফোন কেটে দিন।',
  'gu-IN': 'રોકાઓ! આ એક સ્કેમ કોલ હોઈ શકે છે. કૃપા કરીને કોઈ પણ OTP કે UPI પિન શેર કરશો નહીં. હમણાં જ ફોન કાપી નાખો.',
  'pa-IN': 'ਰੁਕੋ! ਇਹ ਇੱਕ ਸਕੈਮ ਕਾਲ ਹੋ ਸਕਦੀ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕੋਈ ਵੀ OTP ਜਾਂ UPI ਪਿੰਨ ਸਾਂਝਾ ਨਾ ਕਰੋ। ਹੁਣੇ ਫ਼ੋਨ ਕੱਟ ਦਿਓ।',
  'od-IN': 'ଅଟକନ୍ତୁ! ଏହା ଏକ ସ୍କାମ୍ କଲ୍ ହୋଇପାରେ। ଦୟାକରି କୌଣସି OTP କିମ୍ବା UPI ପିନ୍ ସେୟାର କରନ୍ତୁ ନାହିଁ। ଏବେ ହିଁ ଫୋନ୍ କାଟିଦିଅନ୍ତୁ।',
  'en-IN': 'Stop! This looks like a scam call. Do not share any OTP or UPI PIN. Hang up now.',
};

export const BULBUL_SPEAKER_MAP = {
  'hi-IN': 'priya',
  'mr-IN': 'priya',
  'gu-IN': 'priya',
  'te-IN': 'priya',
  'ta-IN': 'ishita',
  'kn-IN': 'ishita',
  'en-IN': 'ishita',
  'ml-IN': 'pooja',
  'od-IN': 'pooja',
  'bn-IN': 'roopa',
  'pa-IN': 'roopa',
};

export function getWarningConfig(languageCode = 'hi-IN') {
  const normalized = WARNING_MESSAGES[languageCode] ? languageCode : 'en-IN';
  return {
    language_code: normalized,
    text: WARNING_MESSAGES[normalized],
    speaker: BULBUL_SPEAKER_MAP[normalized] || 'ishita',
  };
}
