export type ArtworkId =
  | 'coffee'
  | 'takeaway'
  | 'handshake'
  | 'compass'
  | 'calendar'
  | 'mountain'
  | 'receipt'
  | 'bakery'
  | 'train'
  | 'market'
  | 'metro'
  | 'morning'
  | 'chat'
  | 'ticket'
  | 'clock'
  | 'book';

export function getLessonArtwork(lessonId: string): ArtworkId {
  if (lessonId.includes('en-u1-l1') || lessonId.includes('es-u1-l1')) return 'coffee';
  if (lessonId.includes('de-u1-l1') || lessonId.includes('fr-u1-l1')) return 'bakery';
  if (
    lessonId.includes('en-u1-l2') ||
    lessonId.includes('de-u1-l3') ||
    lessonId.includes('fr-u1-l2') ||
    lessonId.includes('es-u1-l2')
  ) {
    return 'handshake';
  }
  if (lessonId.includes('en-u1-l3')) return 'compass';
  if (lessonId.includes('de-u1-l2') || lessonId.includes('fr-u1-l3') || lessonId.includes('es-u1-l3')) {
    return 'receipt';
  }
  if (lessonId.includes('en-u2-l1') || lessonId.includes('de-u2-l2') || lessonId.includes('fr-u2-l3')) {
    return 'calendar';
  }
  if (lessonId.includes('en-u2-l2') || lessonId.includes('es-u2-l2')) return 'mountain';
  if (lessonId.includes('de-u2-l1')) return 'train';
  if (lessonId.includes('de-u2-l3')) return 'market';
  if (lessonId.includes('fr-u2-l1')) return 'metro';
  if (lessonId.includes('fr-u2-l2')) return 'morning';
  if (lessonId.includes('es-u2-l1')) return 'ticket';
  return 'book';
}

export function getOptionArtwork(optionText: string, index: number): ArtworkId {
  const t = optionText.toLowerCase();
  if (t.includes('dibawa pulang') || t.includes('bungkus')) return 'takeaway';
  if (t.includes('kopi') || t.includes('gula') || t.includes('minum')) return 'coffee';
  if (t.includes('kartu') || t.includes('tunai') || t.includes('tagihan') || t.includes('bayar')) {
    return 'receipt';
  }
  if (t.includes('kereta') || t.includes('stasiun') || t.includes('peron')) return 'train';
  if (t.includes('tiket')) return 'ticket';
  if (t.includes('jam') || t.includes('menit') || t.includes('waktu') || t.includes('segera')) {
    return 'clock';
  }
  if (t.includes('jalan') || t.includes('seberang') || t.includes('arah') || t.includes('lokasi')) {
    return 'compass';
  }
  if (t.includes('roti') || t.includes('makanan') || t.includes('pasar')) return 'bakery';
  if (t.includes('bertemu') || t.includes('adaptasi') || t.includes('teman') || t.includes('mengajak')) {
    return 'handshake';
  }
  const fallbacks: ArtworkId[] = ['chat', 'book', 'compass', 'calendar'];
  return fallbacks[index % fallbacks.length];
}
