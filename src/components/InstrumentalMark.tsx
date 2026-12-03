// Clé de fa blanche (couleur du texte) pour les chansons instrumentales.
export default function InstrumentalMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`inline-block flex-shrink-0 text-text ${className}`} role="img" aria-label="Instrumentali">
      <g fill="currentColor">
        <circle cx="7.2" cy="8.6" r="2.3" />
        <circle cx="19.2" cy="6.6" r="1.3" />
        <circle cx="19.2" cy="12.4" r="1.3" />
      </g>
      <path d="M7.2 8.6C7.2 4.2 15.6 3.6 15.8 9.8C16 15.6 11.4 19.6 5 21.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
