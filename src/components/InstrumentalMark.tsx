import { Music } from 'lucide-react'

// Petite note de musique blanche (couleur du texte) pour les chansons instrumentales.
export default function InstrumentalMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return <Music className={`inline-block flex-shrink-0 text-text ${className}`} aria-label="Instrumentali" />
}
