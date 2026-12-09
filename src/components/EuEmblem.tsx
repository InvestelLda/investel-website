/**
 * Emblema da União Europeia (bandeira europeia), desenhado segundo as
 * especificações gráficas oficiais: proporção 3:2, 12 estrelas de cinco pontas
 * num círculo de raio = 1/3 da altura, cada estrela com raio = 1/18 da altura.
 * Cores: Reflex Blue #003399 e amarelo #FFCC00.
 */
export function EuEmblem({ height = 40, label = 'Emblema da União Europeia' }: { height?: number; label?: string }) {
  const W = 300;
  const H = 200;
  const cx = W / 2;
  const cy = H / 2;
  const R = H / 3;
  const r = H / 18;
  const star = (x: number, y: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.382;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(x + rad * Math.cos(a)).toFixed(2)},${(y + rad * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  };
  return (
    <svg
      className="eu-emblem"
      viewBox={`0 0 ${W} ${H}`}
      width={(height * 3) / 2}
      height={height}
      role="img"
      aria-label={label}
    >
      <rect width={W} height={H} fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 6;
        return <polygon key={i} points={star(cx + R * Math.cos(a), cy + R * Math.sin(a))} fill="#FFCC00" />;
      })}
    </svg>
  );
}
