/**
 * Logótipo tipográfico provisório da INVESTEL.
 * Não foi encontrado um logótipo oficial; substituir por SVG definitivo
 * quando existir (manter a mesma API: herda a cor via currentColor).
 */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`}>
      <span className="wordmark__rule" aria-hidden="true" />
      <span className="wordmark__text">INVESTEL</span>
    </span>
  );
}
