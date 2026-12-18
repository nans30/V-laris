import { useMemo, useState } from 'react';
import { getAllLessonsForLanguage, LANGUAGE_PACKS } from '../data';
import { getVocabPhotoUrl } from '../lib/figmaAssets';
import { playTapPop } from '../lib/soundFx';
import { speakText } from '../lib/speech';
import type { LanguageCode, SrsRecord } from '../types/curriculum';
import {
  AlertTriangleIcon,
  BookmarkIcon,
  CircleCheckIcon,
  CircleXIcon,
  SpeakerIcon
} from './Icons';

interface GlossaryViewProps {
  language: LanguageCode;
  completedLessonIds: string[];
  dueVocabIds: Set<string>;
  srsMap: Record<string, SrsRecord>;
  onGoToLearn: () => void;
  onStartReview: () => void;
  onSpeechError: (msg: string) => void;
}

type StatusFilter = 'all' | 'due' | 'learning' | 'mastered';

export function GlossaryView({
  language,
  completedLessonIds,
  dueVocabIds,
  srsMap,
  onGoToLearn,
  onStartReview,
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
      .flatMap((lesson) =>
        lesson.newVocab.map((vocab) => {
          const rec = srsMap[vocab.id];
          let status: 'due' | 'learning' | 'mastered' = 'learning';
          if (dueVocabIds.has(vocab.id)) {
            status = 'due';
          } else if (rec && rec.correctStreak >= 2) {
            status = 'mastered';
          }
          return { vocab, lessonId: lesson.id, status };
        })
      );
  }, [language, completedSet, dueVocabIds, srsMap]);

  const counts = useMemo(() => {
    let due = 0;
    let learning = 0;
    let mastered = 0;
    for (const item of learnedItems) {
      if (item.status === 'due') due += 1;
      else if (item.status === 'mastered') mastered += 1;
      else learning += 1;
    }
    return { due, learning, mastered };
  }, [learnedItems]);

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
          <h1 className="page-title">Kamus ({pack.nativeName})</h1>
          <p className="page-subtitle">
            Pantau kata yang perlu diulang, sedang dilatih, dan sudah dikuasai lengkap dengan
            contoh kalimat aslinya.
          </p>
        </div>
      </header>

      {/* Figma Vocabulary Screen: 3 Clean Colored Summary Tiles */}
      <div className="figma-vocab-stats" role="group" aria-label="Filter status penguasaan kosakata">
        <button
          type="button"
          className={`figma-stat-tile is-danger${filter === 'due' ? ' is-selected' : ''}`}
          aria-pressed={filter === 'due'}
          onClick={() => {
            playTapPop();
            setFilter((prev) => (prev === 'due' ? 'all' : 'due'));
          }}
        >
          <CircleXIcon size={24} />
          <span className="figma-stat-tile-label">Perlu Ulang</span>
          <strong className="figma-stat-tile-num">{counts.due}</strong>
        </button>

        <button
          type="button"
          className={`figma-stat-tile is-brand${filter === 'learning' ? ' is-selected' : ''}`}
          aria-pressed={filter === 'learning'}
          onClick={() => {
            playTapPop();
            setFilter((prev) => (prev === 'learning' ? 'all' : 'learning'));
          }}
        >
          <AlertTriangleIcon size={24} />
          <span className="figma-stat-tile-label">Dilatih</span>
          <strong className="figma-stat-tile-num">{counts.learning}</strong>
        </button>

        <button
          type="button"
          className={`figma-stat-tile is-success${filter === 'mastered' ? ' is-selected' : ''}`}
          aria-pressed={filter === 'mastered'}
          onClick={() => {
            playTapPop();
            setFilter((prev) => (prev === 'mastered' ? 'all' : 'mastered'));
          }}
        >
          <CircleCheckIcon size={24} />
          <span className="figma-stat-tile-label">Dikuasai</span>
          <strong className="figma-stat-tile-num">{counts.mastered}</strong>
        </button>
      </div>

      {/* Saved Vocabulary Soft-Blue Row (Figma Vocabulary Screen) */}
      <div className="figma-saved-bar">
        <div className="figma-saved-left">
          <span className="figma-saved-icon" aria-hidden="true">
            <BookmarkIcon size={18} />
          </span>
          <span>Total ungkapan tersimpan ({pack.nameId})</span>
        </div>
        <strong className="figma-saved-count">{learnedItems.length}</strong>
      </div>

      {learnedItems.length === 0 ? (
        <section className="empty-state-box" aria-label="Kamus masih kosong">
          <h2 className="empty-state-title">Kamus {pack.nameId} masih kosong</h2>
          <p className="empty-state-text">
            Selesaikan pelajaran pertama di tab Belajar supaya pola i+1 dan contoh kalimat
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
                placeholder="Misal: nama, kopi, terima kasih..."
              />
            </div>

            {filter !== 'all' && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setFilter('all')}
              >
                Tampilkan Semua ({learnedItems.length})
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <section className="empty-state-box">
              <h2 className="empty-state-title">Tidak ada ungkapan yang cocok</h2>
              <p className="empty-state-text">
                Coba ubah kata pencarian atau tampilkan semua kategori penguasaan.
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
            <div className="figma-vocab-list">
              {filteredItems.map(({ vocab, status }, idx) => (
                <article
                  key={vocab.id}
                  className={`figma-vocab-card${status === 'due' ? ' is-highlighted' : ''}`}
                >
                  <div className="figma-vocab-thumb">
                    <img
                      src={getVocabPhotoUrl(idx)}
                      alt=""
                      width={52}
                      height={52}
                      loading="lazy"
                      className="figma-thumb-photo"
                    />
                  </div>
                  <div className="figma-vocab-body">
                    <div className="figma-vocab-top">
                      <h2 className="figma-vocab-term">{vocab.term}</h2>
                      <span
                        className={`glossary-status ${
                          status === 'due'
                            ? 'is-due'
                            : status === 'mastered'
                            ? 'is-mastered'
                            : ''
                        }`}
                      >
                        {status === 'due'
                          ? 'Perlu Ulang'
                          : status === 'mastered'
                          ? 'Dikuasai'
                          : 'Dilatih'}
                      </span>
                    </div>
                    <p className="figma-vocab-meaning">
                      {vocab.meaningId} <span className="vocab-pronunciation">({vocab.pronunciation})</span>
                    </p>
                    <p className="figma-vocab-example">
                      <em>{vocab.exampleSentence}</em> ({vocab.exampleTranslationId})
                    </p>
                  </div>
                  <button
                    type="button"
                    className="icon-btn is-compact"
                    aria-label={`Putar pengucapan ${vocab.term}`}
                    onClick={() =>
                      speakText(vocab.exampleSentence, pack.speechLocale, 0.95, {
                        onError: onSpeechError
                      })
                    }
                  >
                    <SpeakerIcon size={17} />
                  </button>
                </article>
              ))}
            </div>
          )}

          {counts.due > 0 && (
            <div style={{ marginTop: '20px' }}>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={onStartReview}
              >
                Ulangi {counts.due} Ungkapan Sekarang
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
