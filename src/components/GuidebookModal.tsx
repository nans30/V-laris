import { useEffect } from 'react';
import { playTapPop } from '../lib/soundFx';
import { speakText } from '../lib/speech';
import type { Unit } from '../types/curriculum';
import { CloseMarkIcon, SpeakerIcon } from './Icons';

interface GuidebookModalProps {
  unit: Unit;
  speechLocale: string;
  onClose: () => void;
  onSpeechError: (msg: string) => void;
}

export function GuidebookModal({
  unit,
  speechLocale,
  onClose,
  onSpeechError
}: GuidebookModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guidebook-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel is-wide">
        <div className="modal-header">
          <div>
            <span className="unit-level-tag">{unit.level}</span>
            <h2 id="guidebook-title" className="modal-title">
              Panduan {unit.title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Tutup panduan unit"
          >
            <CloseMarkIcon size={18} />
          </button>
        </div>

        <div className="guidebook-section">
          <h3 className="guidebook-heading">Pola Inti Unit Ini</h3>
          <p className="guidebook-body">{unit.guidebook.grammarFocus}</p>
        </div>

        <div className="guidebook-section is-culture">
          <h3 className="guidebook-heading">Catatan Budaya Penutur Asli</h3>
          <p className="guidebook-body">{unit.guidebook.culturalNote}</p>
        </div>

        {unit.guidebook.commonTraps && unit.guidebook.commonTraps.length > 0 && (
          <div className="guidebook-section is-traps">
            <h3 className="guidebook-heading">Jebakan Umum (Hindari Ini)</h3>
            <div className="guidebook-traps-list">
              {unit.guidebook.commonTraps.map((trap, idx) => (
                <div key={idx} className="trap-row">
                  <div className="trap-compare">
                    <span className="trap-wrong">{trap.wrong}</span>
                    <span className="trap-arrow" aria-hidden="true">-&gt;</span>
                    <span className="trap-right">{trap.right}</span>
                  </div>
                  <p className="trap-note">{trap.noteId}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="guidebook-section">
          <h3 className="guidebook-heading">Frasa Kunci (Ketuk Audio untuk Mendengar)</h3>
          <div className="guidebook-phrase-list">
            {unit.guidebook.keyPhrases.map((item) => (
              <div key={item.phrase} className="guidebook-phrase-row">
                <div>
                  <strong className="guidebook-phrase-text">{item.phrase}</strong>
                  <span className="guidebook-phrase-sub">{item.meaningId}</span>
                </div>
                <button
                  type="button"
                  className="icon-btn is-compact"
                  aria-label={`Putar pengucapan ${item.phrase}`}
                  onClick={() => {
                    playTapPop();
                    speakText(item.phrase, speechLocale, 0.94, { onError: onSpeechError });
                  }}
                >
                  <SpeakerIcon size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-primary" onClick={onClose}>
            Siap Lanjut Belajar
          </button>
        </div>
      </div>
    </div>
  );
}
