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
  MasteryBarsIcon,
  SearchIcon,
  SpeakerIcon
} from './Icons';

interface GlossaryViewProps {
  language: LanguageCode;
  completedLessonIds: string[];
  dueVocabIds: Set<string>;
  srsMap: Record<string, SrsRecord>;
  onGoToLearn: () => void;
  onStartReview: () => void;
  onOpenFlashcards: () => void;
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
  onOpenFlashcards,
  onSpeechError
}: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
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
          let bars: 1 | 2 | 3 = 2;
          if (dueVocabIds.has(vocab.id)) {
            status = 'due';
            bars = 1;
          } else if (rec && rec.correctStreak >= 2) {
            status = 'mastered';
            bars = 3;
          }
          return { vocab, status, bars };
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
      {/* Exact Figma Vocabulary Screen Header: Title left + Square Search Icon Button right */}
      <header className="figma-vocab-header">
        <h1 className="page-title">Kamus</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '42px', padding: '6px 14px', fontSize: '0.86rem' }}
            onClick={() => {
              playTapPop();
              onOpenFlashcards();
            }}
          >
            Flashcard
          </button>
          <button
            type="button"
            className="figma-square-icon-btn"
            aria-expanded={searchOpen}
            aria-label="Cari kosakata"
            onClick={() => {
              playTapPop();
              setSearchOpen((v) => !v);
            }}
          >
            <SearchIcon size={20} />
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="field-group" style={{ marginBottom: '16px' }}>
          <label htmlFor="glossary-search" className="sr-only">
            Cari ungkapan atau arti
          </label>
          <input
            id="glossary-search"
            type="search"
            className="text-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cari ungkapan ${pack.nameId} atau arti...`}
          />
        </div>
      )}

      {/* Exact Figma 3 Colored Summary Tiles */}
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

      {/* Exact Figma Soft-Blue Saved Vocabulary Bar */}
      <div className="figma-saved-bar">
        <div className="figma-saved-left">
          <span className="figma-saved-icon" aria-hidden="true">
            <BookmarkIcon size={18} />
          </span>
          <span>Kosakata tersimpan ({pack.nativeName})</span>
        </div>
        <strong className="figma-saved-count">{learnedItems.length}</strong>
      </div>

      {learnedItems.length === 0 ? (
        <section className="empty-state-box" aria-label="Kamus masih kosong">
          <h2 className="empty-state-title">Kamus {pack.nameId} masih kosong</h2>
          <p className="empty-state-text">
            Selesaikan pelajaran pertama di tab Belajar supaya pola i+1 dan contoh kalimat aslinya
            otomatis tercatat di sini.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" className="btn-primary" onClick={onGoToLearn}>
              Mulai Pelajaran Pertama
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                playTapPop();
                onOpenFlashcards();
              }}
            >
              Coba Flashcard ({pack.nativeName})
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="figma-section-row">
            <h2 className="figma-section-title">Ungkapan Kamu</h2>
            {filter !== 'all' && (
              <button type="button" className="btn-ghost" onClick={() => setFilter('all')}>
                Lihat Semua ({learnedItems.length})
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
              {filteredItems.map(({ vocab, status, bars }, idx) => (
                <article
                  key={vocab.id}
                  className={`figma-vocab-card${status === 'due' ? ' is-highlighted' : ''}`}
                >
                  <div
                    className={`figma-vocab-thumb${status === 'due' ? ' is-ringed' : ''}`}
                  >
                    <img
                      src={getVocabPhotoUrl(idx)}
                      alt=""
                      width={56}
                      height={56}
                      loading="lazy"
                      className="figma-thumb-photo"
                    />
                  </div>
                  <div className="figma-vocab-body">
                    <h3 className="figma-vocab-term">{vocab.term}</h3>
                    <p className="figma-vocab-meaning">{vocab.meaningId}</p>
                    <p className="figma-vocab-example">
                      <em>{vocab.exampleSentence}</em>
                    </p>
                  </div>
                  <div className="figma-vocab-right-col">
                    <span
                      className="figma-mastery-bars"
                      aria-label={`Tingkat penguasaan ${bars} dari 3`}
                    >
                      <MasteryBarsIcon level={bars} size={20} />
                    </span>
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
                  </div>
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
                Ulangi
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
