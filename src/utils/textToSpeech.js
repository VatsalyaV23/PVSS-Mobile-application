import Tts from 'react-native-tts';

const TTS_LANGUAGE = process.env.REACT_APP_TTS_LANGUAGE || 'en-US';
const SPEECH_RATE = 0.5;

Tts.setDefaultLanguage(TTS_LANGUAGE);
Tts.setDefaultRate(SPEECH_RATE);

export function speak(text) {
  if (!text) return;
  Tts.stop();
  Tts.speak(text);
}
