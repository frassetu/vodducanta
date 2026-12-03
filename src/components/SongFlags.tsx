'use client'

import VerifiedBadge from './VerifiedBadge'
import InstrumentalMark from './InstrumentalMark'

// Deux cases à cocher réservées à l'administrateur (formulaires d'ajout et de modification) :
// « Instrumentali » (pas de paroles, la chanson affiche 🎼) et « Verificata » (badge bleu, visible seulement de l'admin).
interface Props {
  instrumentale: boolean
  verifiee: boolean
  onChange: (next: { instrumentale: boolean; verifiee: boolean }) => void
}

export default function SongFlags({ instrumentale, verifiee, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <label className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-card border border-border cursor-pointer">
        <input
          type="checkbox"
          checked={instrumentale}
          onChange={(e) => onChange({ instrumentale: e.target.checked, verifiee: e.target.checked ? false : verifiee })}
          className="w-4 h-4 accent-accent"
        />
        <span className="text-text text-sm flex items-center gap-2">Instrumentali <InstrumentalMark className="w-4 h-4" /></span>
      </label>
      {!instrumentale && (
        <label className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-card border border-border cursor-pointer">
          <input
            type="checkbox"
            checked={verifiee}
            onChange={(e) => onChange({ instrumentale, verifiee: e.target.checked })}
            className="w-4 h-4 accent-accent"
          />
          <span className="text-text text-sm flex items-center gap-2">Verificata <VerifiedBadge className="w-4 h-4" /></span>
        </label>
      )}
    </div>
  )
}
