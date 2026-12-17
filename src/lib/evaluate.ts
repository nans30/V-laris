export interface EvaluationResult {
  isCorrect: boolean;
  minorAccentNote?: string;
  mismatchHint?: string;
}

function normalizeBasic(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'«»¿¡()]/g, '')
    .replace(/\s+/g, ' ');
}

function stripDiacritics(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss');
}

export function evaluateAnswer(
  userInput: string,
  acceptedAnswers: string[],
  naturalAnswer: string
): EvaluationResult {
  const cleanedUser = normalizeBasic(userInput);
  if (!cleanedUser) {
    return {
      isCorrect: false,
      mismatchHint: 'Jawaban masih kosong.'
    };
  }

  for (const candidate of acceptedAnswers) {
    if (normalizeBasic(candidate) === cleanedUser) {
      return { isCorrect: true };
    }
  }

  const foldedUser = stripDiacritics(cleanedUser);
  for (const candidate of acceptedAnswers) {
    if (stripDiacritics(normalizeBasic(candidate)) === foldedUser) {
      return {
        isCorrect: true,
        minorAccentNote: `Sudah tepat! Perhatikan tanda aksen pada ejaan aslinya: "${naturalAnswer}".`
      };
    }
  }

  const expectedWords = normalizeBasic(naturalAnswer).split(' ');
  const userWords = cleanedUser.split(' ');
  const differing = userWords.filter((w) => !expectedWords.includes(w));

  const mismatchHint =
    differing.length > 0
      ? `Bagian "${differing.slice(0, 3).join(' ')}" kurang tepat untuk konteks ini.`
      : 'Susunan atau pilihan katanya belum cocok dengan kalimat alami.';

  return {
    isCorrect: false,
    mismatchHint
  };
}
