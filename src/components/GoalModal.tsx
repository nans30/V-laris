import { useEffect, useState } from 'react';
import { CloseMarkIcon } from './Icons';

interface GoalModalProps {
  dailyGoalXp: number;
  onSaveGoal: (xp: number) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const GOAL_PRESETS = [
  { xp: 30, label: 'Santai', detail: '1 sesi singkat per hari (sekitar 3 menit)' },
  { xp: 50, label: 'Rutin', detail: '1 sampai 2 sesi per hari (sekitar 6 menit)' },
  { xp: 100, label: 'Serius', detail: '2 sampai 3 sesi per hari (sekitar 12 menit)' }
];

export function GoalModal({
  dailyGoalXp,
  onSaveGoal,
  onResetProgress,
  onClose
}: GoalModalProps) {
  const [selectedGoal, setSelectedGoal] = useState(dailyGoalXp);
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="goal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="goal-modal-title" className="modal-title">
            Target Belajar Harian
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Tutup pengaturan"
          >
            <CloseMarkIcon size={18} />
          </button>
        </div>

        <div className="goal-option-list" role="radiogroup" aria-label="Pilih target XP harian">
          {GOAL_PRESETS.map((preset) => {
            const isSelected = selectedGoal === preset.xp;
            return (
              <button
                key={preset.xp}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`goal-option-btn${isSelected ? ' is-selected' : ''}`}
                onClick={() => setSelectedGoal(preset.xp)}
              >
                <span>
                  <strong>{preset.label}</strong>
                  <span style={{ display: 'block', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {preset.detail}
                  </span>
                </span>
                <strong>{preset.xp} XP</strong>
              </button>
            );
          })}
        </div>

        <div className="session-actions">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Batal
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onSaveGoal(selectedGoal);
              onClose();
            }}
          >
            Simpan Target
          </button>
        </div>

        <div className="modal-danger-zone">
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
            Progres XP, streak, dan antrean ulangan disimpan secara lokal di browser ini.
          </p>
          {!confirmingReset ? (
            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => setConfirmingReset(true)}
            >
              Reset Semua Progres Lokal
            </button>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn-danger-outline"
                onClick={() => {
                  onResetProgress();
                  onClose();
                }}
              >
                Ya, Hapus Progres Sekarang
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmingReset(false)}
              >
                Batal Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
