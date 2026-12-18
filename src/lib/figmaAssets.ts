const LESSON_PHOTO_MAP: Record<string, string> = {
  'u0-l1': '/assets/figma/lesson-friend-1.png',
  'u0-l2': '/assets/figma/lesson-friend-2.png',
  'u0-l3': '/assets/figma/lesson-friend-3.png',
  'u0-l4': '/assets/figma/lesson-friend-4.png',
  'u0-l5': '/assets/figma/lesson-friend-5.png',
  'u1-l1': '/assets/figma/lesson-travel-5.png',
  'u1-l2': '/assets/figma/lesson-friend-4.png',
  'u1-l3': '/assets/figma/lesson-travel-2.png',
  'u1-l4': '/assets/figma/lesson-travel-1.png',
  'u1-l5': '/assets/figma/lesson-friend-2.png',
  'u2-l1': '/assets/figma/lesson-travel-4.png',
  'u2-l2': '/assets/figma/lesson-travel-3.png',
  'u2-l3': '/assets/figma/lesson-friend-5.png',
  'u2-l4': '/assets/figma/lesson-friend-1.png',
  'u2-l5': '/assets/figma/lesson-travel-5.png',
  'u3-l1': '/assets/figma/lesson-travel-1.png',
  'u3-l2': '/assets/figma/lesson-friend-1.png',
  'u3-l3': '/assets/figma/lesson-travel-5.png',
  'u3-l4': '/assets/figma/lesson-friend-3.png',
  'u3-l5': '/assets/figma/lesson-travel-3.png',
  'u4-l1': '/assets/figma/lesson-travel-2.png',
  'u4-l2': '/assets/figma/lesson-friend-3.png',
  'u4-l3': '/assets/figma/lesson-travel-4.png',
  'u4-l4': '/assets/figma/lesson-friend-4.png',
  'u4-l5': '/assets/figma/lesson-travel-1.png'
};

const VOCAB_PHOTOS = [
  '/assets/figma/vocab-1.png',
  '/assets/figma/vocab-2.png',
  '/assets/figma/vocab-3.png',
  '/assets/figma/lesson-travel-1.png',
  '/assets/figma/lesson-travel-2.png',
  '/assets/figma/lesson-friend-2.png'
];

export function getLessonPhotoUrl(lessonId: string): string {
  const suffix = lessonId.replace(/^[a-z]{2}-/, '');
  return LESSON_PHOTO_MAP[suffix] ?? '/assets/figma/lesson-travel-1.png';
}

export function getChapterTestPhotoUrl(unitOrder: number): string {
  return unitOrder % 2 === 1
    ? '/assets/figma/lesson-test-1.png'
    : '/assets/figma/lesson-test-2.png';
}

export function getVocabPhotoUrl(index: number): string {
  return VOCAB_PHOTOS[index % VOCAB_PHOTOS.length];
}

export function getTutorMediaPhotoUrl(lessonOrder: number): string {
  return lessonOrder % 2 === 1
    ? '/assets/figma/tutor-lesson-1.png'
    : '/assets/figma/tutor-lesson-2.png';
}
