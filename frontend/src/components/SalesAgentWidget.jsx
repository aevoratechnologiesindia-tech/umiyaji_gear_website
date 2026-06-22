import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const scripts = {
  en: {
    lang: 'en-IN',
    bubble: 'Send photo, get quote',
    tap: 'Click once to hear voice',
    text: 'Umiyaji Gear Chakkar manufactures industrial gears and provides gearbox repairing service in Rajkot. Send your gear or gearbox photo on WhatsApp for quick guidance and quotation.'
  },
  gu: {
    lang: 'gu-IN',
    bubble: '\u0aab\u0acb\u0a9f\u0acb \u0aae\u0acb\u0a95\u0ab2\u0acb, \u0a95\u0acd\u0ab5\u0acb\u0a9f \u0aae\u0ac7\u0ab3\u0ab5\u0acb',
    tap: '\u0a85\u0ab5\u0abe\u0a9c \u0ab8\u0abe\u0a82\u0aad\u0ab3\u0ab5\u0abe \u0a95\u0acd\u0ab2\u0abf\u0a95 \u0a95\u0ab0\u0acb',
    text: '\u0a89\u0aae\u0abf\u0aaf\u0abe\u0a9c\u0ac0 \u0a97\u0abf\u0aaf\u0ab0 \u0a9a\u0a95\u0acd\u0a95\u0ab0 \u0ab0\u0abe\u0a9c\u0a95\u0acb\u0a9f\u0aae\u0abe\u0a82 \u0a87\u0aa8\u0acd\u0aa1\u0ab8\u0acd\u0a9f\u0acd\u0ab0\u0ac0\u0aaf\u0ab2 \u0a97\u0abf\u0aaf\u0ab0 \u0aae\u0ac7\u0aa8\u0acd\u0aaf\u0ac1\u0aab\u0ac7\u0a95\u0acd\u0a9a\u0ab0\u0abf\u0a82\u0a97 \u0a85\u0aa8\u0ac7 \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab0\u0ac0\u0aaa\u0ac7\u0ab0\u0abf\u0a82\u0a97 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a86\u0aaa\u0ac7 \u0a9b\u0ac7. \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa5\u0ab5\u0abe \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8\u0aa8\u0acb \u0aab\u0acb\u0a9f\u0acb \u0ab5\u0acb\u0a9f\u0acd\u0ab8\u0a8f\u0aaa \u0aaa\u0ab0 \u0aae\u0acb\u0a95\u0ab2\u0acb, \u0a9d\u0aa1\u0aaa\u0ac0 \u0aae\u0abe\u0ab0\u0acd\u0a97\u0aa6\u0ab0\u0acd\u0ab6\u0aa8 \u0a85\u0aa8\u0ac7 \u0a95\u0acd\u0ab5\u0acb\u0a9f \u0aae\u0ab3\u0ab6\u0ac7.'
  },
  hi: {
    lang: 'hi-IN',
    bubble: '\u092b\u094b\u091f\u094b \u092d\u0947\u091c\u0947\u0902, \u0915\u094b\u091f \u092a\u093e\u090f\u0902',
    tap: '\u0906\u0935\u093e\u091c\u093c \u0938\u0941\u0928\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u094d\u0932\u093f\u0915 \u0915\u0930\u0947\u0902',
    text: '\u0909\u092e\u093f\u092f\u093e\u091c\u0940 \u0917\u093f\u092f\u0930 \u091a\u0915\u094d\u0915\u0930 \u0930\u093e\u091c\u0915\u094b\u091f \u092e\u0947\u0902 \u0907\u0902\u0921\u0938\u094d\u091f\u094d\u0930\u093f\u092f\u0932 \u0917\u093f\u092f\u0930 \u092e\u0948\u0928\u094d\u092f\u0941\u092b\u0948\u0915\u094d\u091a\u0930\u093f\u0902\u0917 \u0914\u0930 \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0930\u093f\u092a\u0947\u092f\u0930\u093f\u0902\u0917 \u0938\u0930\u094d\u0935\u093f\u0938 \u0926\u0947\u0924\u093e \u0939\u0948\u0964 \u0917\u093f\u092f\u0930 \u092f\u093e \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0915\u093e \u092b\u094b\u091f\u094b \u0935\u094d\u0939\u093e\u091f\u094d\u0938\u090f\u092a \u092a\u0930 \u092d\u0947\u091c\u0947\u0902, \u091c\u0932\u094d\u0926\u0940 \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928 \u0914\u0930 \u0915\u094b\u091f \u092e\u093f\u0932\u0947\u0917\u093e\u0964'
  }
};

const preferredVoiceNames = {
  en: ['ravi', 'google english india', 'microsoft ravi', 'aarav', 'kabir', 'male'],
  gu: ['gujarati', 'ravi', 'hemant', 'aarav', 'kabir', 'male'],
  hi: ['google hindi', 'microsoft hemant', 'hemant', 'ravi', 'madhur', 'aarav', 'kabir', 'male']
};

const femaleVoiceTokens = ['female', 'woman', 'girl', 'zira', 'aria', 'jenny', 'susan', 'samantha', 'victoria', 'karen', 'neerja', 'heera', 'priya', 'shruti', 'swara', 'kalpana', 'lekha'];
const maleVoiceTokens = ['male', 'man', 'ravi', 'hemant', 'amit', 'kabir', 'mohan', 'madhur', 'kumar', 'pradeep', 'mark', 'david', 'george', 'daniel', 'guy', 'roger', 'ryan', 'tony'];

function hasNameToken(voice, tokens) {
  const name = voice.name?.toLowerCase() || '';
  return tokens.some((token) => name.includes(token.toLowerCase()));
}

function scoreVoice(voice, targetLang) {
  const lang = voice.lang?.toLowerCase() || '';
  const name = voice.name?.toLowerCase() || '';
  const target = targetLang.toLowerCase();
  const base = target.split('-')[0];
  let score = 0;

  if (lang === target) score += 380;
  if (lang.startsWith(`${base}-`)) score += 280;
  if (lang === base) score += 220;
  if (lang.endsWith('-in') || lang.includes('_in')) score += 95;
  if (hasNameToken(voice, preferredVoiceNames[base] || [])) score += 95;
  if (hasNameToken(voice, maleVoiceTokens)) score += 70;
  if (name.includes('natural') || name.includes('online') || name.includes('neural')) score += 70;
  if (name.includes('google')) score += 40;
  if (name.includes('microsoft')) score += 35;
  if (name.includes('desktop')) score -= 20;
  if (voice.localService === false) score += 20;
  if (hasNameToken(voice, femaleVoiceTokens)) score -= 250;
  return score;
}

function pickVoice(voices, targetLang) {
  const fallbackOrder = targetLang === 'gu-IN'
    ? ['gu-in', 'gu']
    : targetLang === 'hi-IN'
      ? ['hi-in', 'hi']
      : ['en-in', 'en-gb', 'en-us', 'en'];

  for (const langKey of fallbackOrder) {
    const candidates = voices.filter((voice) => {
      const lang = voice.lang?.toLowerCase() || '';
      return langKey.includes('-') ? lang === langKey : lang.startsWith(langKey);
    });
    if (candidates.length) return [...candidates].sort((a, b) => scoreVoice(b, targetLang) - scoreVoice(a, targetLang))[0];
  }

  return null;
}

function voiceSettings(lang) {
  if (lang === 'gu-IN') return { rate: 0.8, pitch: 0.86 };
  if (lang === 'hi-IN') return { rate: 0.82, pitch: 0.88 };
  return { rate: 0.86, pitch: 0.88 };
}

function AgentFigure({ isSpeaking }) {
  return (
    <span className={`sales-agent-figure relative block h-36 w-28 ${isSpeaking ? 'is-speaking' : ''}`} aria-hidden="true">
      <span className="absolute inset-x-4 bottom-0 h-5 rounded-full bg-bluebrand/20 blur-md" />
      <span className="absolute left-1/2 top-2 h-16 w-16 -translate-x-1/2 rounded-full border-4 border-white bg-[linear-gradient(145deg,#f4c9a8,#d9966f)] shadow-premium">
        <span className="absolute left-3 top-6 h-2 w-2 rounded-full bg-bluebrand" />
        <span className="absolute right-3 top-6 h-2 w-2 rounded-full bg-bluebrand" />
        <span className={`absolute left-1/2 top-10 h-1.5 w-5 -translate-x-1/2 rounded-full bg-accentred ${isSpeaking ? 'animate-pulse' : ''}`} />
        <span className="absolute -top-2 left-2 h-6 w-12 rounded-t-full bg-bluebrand" />
      </span>
      <span className="absolute bottom-4 left-1/2 h-20 w-24 -translate-x-1/2 rounded-t-[2rem] border-4 border-white bg-[linear-gradient(145deg,#252B8B,#1E9B63)] shadow-industrial">
        <span className="absolute left-1/2 top-2 h-10 w-8 -translate-x-1/2 rounded-b-xl bg-white/95" />
        <span className="absolute left-2 top-7 h-4 w-4 rounded-full bg-mint" />
        <span className="absolute right-2 top-7 h-4 w-4 rounded-full bg-mint" />
      </span>
      <span className="absolute right-3 top-5 z-20 h-3 w-3 rounded-full bg-geargreen shadow-[0_0_0_6px_rgba(30,155,99,0.18)]" />
      {isSpeaking && <span className="speech-wave absolute right-2 top-10 z-20" />}
    </span>
  );
}

export default function SalesAgentWidget() {
  const { language } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const finishTimer = useRef(null);
  const resumeTimer = useRef(null);
  const selectedScriptRef = useRef(scripts.en);
  const autoAttempted = useRef(false);
  const userActivated = useRef(false);
  const lastStartAt = useRef(0);
  const unlockKey = 'ugc-agent-voice-unlocked';
  const selectedScript = scripts[language] || scripts.en;
  selectedScriptRef.current = selectedScript;

  function stopSpeakingSoon(script = selectedScriptRef.current, delay = Math.min(30000, Math.max(9000, script.text.length * 44))) {
    window.clearTimeout(finishTimer.current);
    finishTimer.current = window.setTimeout(() => setIsSpeaking(false), delay);
  }

  function clearSpeechTimers() {
    window.clearTimeout(finishTimer.current);
    window.clearInterval(resumeTimer.current);
  }

  function speakWithBrowserVoice(script, showTapOnError = true) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      if (showTapOnError) setNeedsTap(true);
      return;
    }

    const runSpeech = () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();

      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = pickVoice(voices, script.lang);
      const settings = voiceSettings(script.lang);
      const utterance = new SpeechSynthesisUtterance(script.text);

      if (!selectedVoice) {
        clearSpeechTimers();
        setIsSpeaking(false);
        if (showTapOnError) setNeedsTap(true);
        return;
      }

      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.lang = script.lang;
      utterance.rate = settings.rate;
      utterance.pitch = settings.pitch;
      utterance.volume = 1;
      utterance.onstart = () => {
        userActivated.current = true;
        sessionStorage.setItem(unlockKey, 'true');
        setNeedsTap(false);
        setIsSpeaking(true);
      };
      utterance.onend = () => {
        clearSpeechTimers();
        setIsSpeaking(false);
        setNeedsTap(false);
      };
      utterance.onerror = () => {
        clearSpeechTimers();
        setIsSpeaking(false);
        if (showTapOnError) setNeedsTap(true);
      };

      window.speechSynthesis.speak(utterance);
      resumeTimer.current = window.setInterval(() => {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      }, 900);
    };

    if (window.speechSynthesis.getVoices().length) {
      runSpeech();
    } else {
      window.speechSynthesis.onvoiceschanged = runSpeech;
      window.setTimeout(runSpeech, 350);
    }
  }

  function speak(script = selectedScriptRef.current, showTapOnError = true) {
    clearSpeechTimers();
    setIsSpeaking(true);
    setNeedsTap(false);
    lastStartAt.current = Date.now();
    stopSpeakingSoon(script);
    speakWithBrowserVoice(script, showTapOnError);
  }

  useEffect(() => {
    const startOnFirstInteraction = () => {
      if (userActivated.current && Date.now() - lastStartAt.current < 700) return;
      userActivated.current = true;
      sessionStorage.setItem(unlockKey, 'true');
      speak(selectedScriptRef.current);
      window.removeEventListener('pointerdown', startOnFirstInteraction, { capture: true });
      window.removeEventListener('keydown', startOnFirstInteraction, { capture: true });
    };

    window.addEventListener('pointerdown', startOnFirstInteraction, { capture: true });
    window.addEventListener('keydown', startOnFirstInteraction, { capture: true });

    const autoTimer = window.setTimeout(() => {
      if (autoAttempted.current) return;
      autoAttempted.current = true;
      userActivated.current = sessionStorage.getItem(unlockKey) === 'true';
      speak(selectedScriptRef.current, false);
      window.setTimeout(() => {
        if (!window.speechSynthesis?.speaking && !window.speechSynthesis?.pending) setNeedsTap(true);
      }, 1200);
    }, 900);

    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener('pointerdown', startOnFirstInteraction, { capture: true });
      window.removeEventListener('keydown', startOnFirstInteraction, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!userActivated.current) return undefined;
    const languageTimer = window.setTimeout(() => speak(selectedScript), 250);
    return () => window.clearTimeout(languageTimer);
  }, [language]);

  useEffect(() => () => {
    clearSpeechTimers();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
    }
  }, []);

  return (
    <aside className="fixed bottom-20 right-1 z-40 w-auto origin-bottom-right scale-75 sm:bottom-24 sm:right-6 sm:w-[min(340px,calc(100vw-24px))] sm:scale-100" aria-label="Gearbox service voice assistant">
      <div className="flex items-end justify-end gap-2">
        {(isSpeaking || needsTap) && (
          <div className="mb-3 hidden max-w-[190px] rounded-xl border border-white/80 bg-white/95 px-3 py-2 text-right shadow-premium backdrop-blur sm:block">
            <p className="text-xs font-black leading-5 text-bluebrand">{needsTap ? selectedScript.tap : selectedScript.bubble}</p>
          </div>
        )}

        <button
          className="relative border-0 bg-transparent p-0"
          type="button"
          onClick={() => {
            userActivated.current = true;
            sessionStorage.setItem(unlockKey, 'true');
            speak(selectedScript);
          }}
          aria-label="Play voice"
        >
          <AgentFigure isSpeaking={isSpeaking} />
          <span className="absolute -left-1 bottom-5 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/80 bg-bluebrand text-white shadow-premium">
            <Volume2 size={15} />
          </span>
        </button>
      </div>
    </aside>
  );
}
