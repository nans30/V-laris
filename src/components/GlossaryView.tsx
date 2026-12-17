import { useMemo, useState } from 'react';
import { getAllLessonsForLanguage, LANGUAGE_PACKS } from '../data';
import { speakText } from '../lib/speech';
import type { LanguageCode } from '../types/curriculum';
import { SpeakerIcon } from './Icons';

interface GlossaryViewProps {
  language: LanguageCode;
  completedLessonIds: string[];
  dueVocabIds: Set<string>;
  onGoToLearn: () => void;
  onSpeechError: (msg: string) => void;
}

type StatusFilter = 'all' | 'due' | 'mastered';

export function GlossaryView({
  language,
  completedLessonIds,
  dueVocabIds,
  onGoToLearn,
  onSpeechError
}: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');

  const pack = LANGUAGE_PACKS[language];
  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);

  const learnedItems = useMemo(() => {
    const lessons = getAllLessonsForLanguage(language);
    return lessons
      .filter((lesson) => completedSet.has(lesson.id))
      .flatMap((lesson) => lesson.newVocab)
      .map((vocab) => {
        const status: 'due' | 'mastered' = dueVocabIds.has(vocab.id) ? 'due' : 'mastered';
        return { vocab, status };
      });
  }, [language, completedSet, dueVocabIds]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return learnedItems.filter(({ vocab, status }) => {
      if (filter !== 'all' && status !== filter) return false;
      if (!q) return true;
      return (
        vocab.term.toLowerCase().includes(q) ||
        vocab.meaningId.toLowerCase().includes(q) ||
        vocab.exampleSentence.toLowerCase().includes(q)
      );
    });
  }, [learnedItems, query, filter]);

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Kamus Kontekstual ({pack.nativeName})</h1>
          <p className="page-subtitle">
            Setiap ungkapan disimpan bersama kalimat alami tempat kamu menemuinya, bukan sebagai
            daftar kata lepas.
          </p>
        </div>
      </header>

      {learnedItems.length === 0 ? (
        <section className="empty-state-box" aria-label="Kamus masih kosong">
          <h2 className="empty-state-title">Kamus {pack.nameId} masih kosong</h2>
          <p className="empty-state-text">
            Selesaikan pelajaran pertama di Peta Belajar supaya pola i+1 dan contoh kalimat
            alaminya otomatis tercatat di sini.
          </p>
          <button type="button" className="btn-primary" onClick={onGoToLearn}>
            Mulai Pelajaran Pertama
          </button>
        </section>
      ) : (
        <>
          <div className="filter-toolbar">
            <div className="field-group search-field">
              <label htmlFor="glossary-search" className="field-label">
                Cari ungkapan atau arti
              </label>
              <input
                id="glossary-search"
                type="search"
                className="text-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Misal: kopi, to go, zahlen..."
              />
            </div>

            <div className="segmented-control" role="group" aria-label="Filter status penguasaan">
              <button
                type="button"
                className={`segment-btn${filter === 'all' ? ' is-selected' : ''}`}
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                Semua ({learnedItems.length})
              </button>
              <button
                type="button"
                className={`segment-btn${filter === 'due' ? ' is-selected' : ''}`}
                aria-pressed={filter === 'due'}
                onClick={() => setFilter('due')}
              >
                Perlu Ulang
              </button>
              <button
                type="button"
                className={`segment-btn${filter === 'mastered' ? ' is-selected' : ''}`}
                aria-pressed={filter === 'mastered'}
                onClick={() => setFilter('mastered')}
              >
                Kuasai
              </button>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <section className="empty-state-box">
              <h2 className="empty-state-title">Tidak ada ungkapan yang cocok</h2>
              <p className="empty-state-text">
                Coba ubah kata pencarian atau tampilkan semua status penguasaan.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
              >
                Reset Pencarian & Filter
              </button>
            </section>
          ) : (
            <div className="glossary-grid">
              {filteredItems.map(({ vocab, status }) => (
                <article key={vocab.id} className="glossary-card">
                  <div className="glossary-top">
                    <div>
                      <h2 className="glossary-term">{vocab.term}</h2>
                      <div className="vocab-pronunciation">Lafal: {vocab.pronunciation}</div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Putar pengucapan ${vocab.term}`}
                      onClick={() =>
                        speakText(vocab.exampleSentence, pack.speechLocale, 0.95, {
                          onError: onSpeechError
                        })
                      }
                    >
                      <SpeakerIcon size={18} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontWeight: 600 }}>{vocab.meaningId}</span>
                    <span className={`glossary-status ${status === 'due' ? 'is-due' : 'is-mastered'}`}>
                      {status === 'due' ? 'Perlu Ulang' : 'Kuasai'}
                    </span>
                  </div>

                  <div className="glossary-example">
                    <strong>{vocab.exampleSentence}</strong>
                    <span>{vocab.exampleTranslationId}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
