export interface SpeechCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeech(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  locale: string,
  rate: number,
  callbacks?: SpeechCallbacks
): void {
  if (!isSpeechSupported()) {
    callbacks?.onError?.(
      'Browser ini belum mendukung pemutar suara Web Speech. Gunakan panduan lafal di bawah kata.'
    );
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const prefix = locale.split('-')[0].toLowerCase();
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase());
    const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
    if (exactMatch) {
      utterance.voice = exactMatch;
    } else if (prefixMatch) {
      utterance.voice = prefixMatch;
    }

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = (event) => {
      if (event.error === 'interrupted' || event.error === 'canceled') {
        callbacks?.onEnd?.();
        return;
      }
      callbacks?.onError?.(
        `Audio untuk bahasa ${locale} gagal diputar. Pastikan suara perangkat aktif atau coba lagi.`
      );
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    callbacks?.onError?.('Terjadi kendala saat memutar audio pengucapan.');
  }
}
