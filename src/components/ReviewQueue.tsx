import { LANGUAGE_PACKS } from '../data';
import { speakText } from '../lib/speech';
import type { LanguageCode, SrsRecord } from '../types/curriculum';
import { SpeakerIcon } from './Icons';

interface ReviewQueueProps {
  language: LanguageCode;
  dueRecords: SrsRecord[];
  onStartSrsSession: () => void;
  onOpenFlashcards: () => void;
  onGoToLearn: () => void;
  onSpeechError: (msg: string) => void;
}

export function ReviewQueue({
  language,
  dueRecords,
  onStartSrsSession,
  onOpenFlashcards,
  onGoToLearn,
  onSpeechError
}: ReviewQueueProps) {
  const pack = LANGUAGE_PACKS[language];

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Ulangi (Spaced Repetition)</h1>
          <p className="page-subtitle">
            Ungkapan {pack.nameId} yang pernah keliru atau waktunya muncul kembali akan terkumpul
            di sini untuk latihan Active Recall dalam kalimat utuh.
          </p>
        </div>
      </header>

      {dueRecords.length === 0 ? (
        <section className="empty-state-box" aria-label="Antrean ulangan kosong">
          <h2 className="empty-state-title">Antrean ulangan masih bersih</h2>
          <p className="empty-state-text">
            Belum ada kata atau frasa {pack.nameId} yang jatuh tempo untuk diulang. Selesaikan satu
            sesi belajar dulu; kata yang pernah salah akan otomatis masuk ke antrean ini.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" className="btn-primary" onClick={onGoToLearn}>
              Kembali ke Peta Belajar
            </button>
            <button type="button" className="btn-secondary" onClick={onOpenFlashcards}>
              Latihan Flashcard ({pack.nativeName})
            </button>
          </div>
        </section>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="lesson-card-focal">
            <div className="lesson-focal-top">
              <span className="lesson-step-label">Siap Diuji Ulang</span>
              <span className="metric-label">{dueRecords.length} ungkapan menunggu</span>
            </div>
            <h2 className="lesson-focal-title">Sesi Penguatan Memori ({pack.nativeName})</h2>
            <p className="lesson-focal-note">
              Sistem akan menguji ulang ungkapan di bawah ini lewat soal konteks dan isian singkat
              sebelum memperpanjang jeda pengulangannya.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button type="button" className="btn-primary" onClick={onStartSrsSession}>
                Mulai Ulangan ({Math.min(dueRecords.length, 5)} Soal)
              </button>
              <button type="button" className="btn-secondary" onClick={onOpenFlashcards}>
                Mode Flashcard
              </button>
            </div>
          </section>

          <div className="glossary-grid">
            {dueRecords.map((rec) => (
              <article key={rec.vocabId} className="glossary-card">
                <div className="glossary-top">
                  <div>
                    <h3 className="glossary-term">{rec.term}</h3>
                    <span style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                      {rec.meaningId}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Dengarkan pengucapan ${rec.term}`}
                    onClick={() =>
                      speakText(rec.exampleSentence, pack.speechLocale, 0.95, {
                        onError: onSpeechError
                      })
                    }
                  >
                    <SpeakerIcon size={18} />
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="glossary-status is-due">
                    {rec.mistakes > 0 ? `${rec.mistakes} kali keliru` : 'Waktunya ulang'}
                  </span>
                  <span className="glossary-status">Benar beruntun: {rec.correctStreak}</span>
                </div>

                <div className="glossary-example">
                  <strong>{rec.exampleSentence}</strong>
                  <span>{rec.exampleTranslationId}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
