interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]/g, '');
}

export function scoreSpokenSentence(
  spokenText: string,
  targetSentence: string
): { matchedIndices: number[]; scorePct: number; passed: boolean } {
  const targetTokens = targetSentence.split(/\s+/).filter(Boolean);
  const spokenSet = new Set(
    spokenText
      .split(/\s+/)
      .map(normalizeWord)
      .filter(Boolean)
  );

  const matchedIndices: number[] = [];
  targetTokens.forEach((token, idx) => {
    const clean = normalizeWord(token);
    if (!clean || spokenSet.has(clean)) {
      matchedIndices.push(idx);
    }
  });

  const scorePct =
    targetTokens.length > 0 ? Math.round((matchedIndices.length / targetTokens.length) * 100) : 0;

  return {
    matchedIndices,
    scorePct,
    passed: scorePct >= 60
  };
}

export function startListening(
  locale: string,
  callbacks: {
    onStart?: () => void;
    onTranscript?: (text: string) => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  }
): () => void {
  const Ctor = getRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.(
      'Browser ini belum mendukung pengenalan suara mikrofon. Kamu bisa mendengarkan contoh lalu lanjut tanpa mikrofon.'
    );
    return () => {};
  }

  try {
    const recognition = new Ctor();
    recognition.lang = locale;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onstart = () => callbacks.onStart?.();
    recognition.onend = () => callbacks.onEnd?.();
    recognition.onerror = (event) => {
      if (event.error === 'no-speech') {
        callbacks.onError?.('Suara belum terdengar. Coba tekan tombol mikrofon dan ucapkan lebih jelas.');
        return;
      }
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        callbacks.onError?.(
          'Izin mikrofon ditolak browser. Aktifkan izin mikrofon atau gunakan opsi lanjut tanpa mikrofon.'
        );
        return;
      }
      if (event.error === 'aborted') return;
      callbacks.onError?.('Kendala saat merekam suara. Coba tekan lagi atau lanjut tanpa mikrofon.');
    };
    recognition.onresult = (event) => {
      let combined = '';
      for (let i = 0; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (res && res[0]) {
          combined += `${res[0].transcript} `;
        }
      }
      callbacks.onTranscript?.(combined.trim());
    };

    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if already ended.
      }
    };
  } catch {
    callbacks.onError?.('Mikrofon tidak dapat dijalankan di tab ini.');
    return () => {};
  }
}
