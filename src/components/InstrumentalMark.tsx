// Clé de sol blanche (couleur du texte) pour les chansons instrumentales.
export default function InstrumentalMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`inline-block flex-shrink-0 text-text ${className}`} role="img" aria-label="Instrumentali">
      <path
        d="M12.8 20.2 L11.6 4.2 C11.2 1.2 15.4 1.8 15 5.8 C14.6 9.6 7.6 10.8 7.6 15 C7.6 18 10 19 12.6 19 C15.4 19 17 17 17 14.8 C17 12.6 15.2 11.2 13 11.2 C11 11.2 9.8 12.4 9.8 14 M12.8 20.2 C12.8 22.4 9.4 22.8 9.4 21"
        fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="9.4" cy="21" r="1.15" fill="currentColor" />
    </svg>
  )
}