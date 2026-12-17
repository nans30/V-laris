import { useEffect, useState } from 'react';
import { isSfxEnabled, playTapPop, setSfxEnabled } from '../lib/soundFx';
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
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '0.92rem' }}>Efek Suara Interaktif</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Nada singkat saat mengetuk kartu, benar, atau selesai sesi.
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={sfxOn}
              className={`btn-secondary${sfxOn ? '' : ''}`}
              style={{
                minWidth: '88px',
                backgroundColor: sfxOn ? 'var(--brand-tint)' : 'var(--bg-page)',
                borderColor: sfxOn ? 'var(--brand)' : 'var(--border-strong)',
                color: sfxOn ? 'var(--brand-tint-ink)' : 'var(--ink-muted)'
              }}
              onClick={() => {
                const next = !sfxOn;
                setSfxEnabled(next);
                setSfxOn(next);
                if (next) playTapPop();
              }}
            >
              {sfxOn ? 'Aktif' : 'Mati'}
            </button>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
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
