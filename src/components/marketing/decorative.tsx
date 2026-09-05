// Gráficos decorativos dibujados en SVG (sin depender de fotografías externas
// ni de acceso a internet): una silueta de bosque de pinos, usada como fondo
// del hero y de la sección de contacto final para dar profundidad visual.

function pineRow(count: number, seedOffset: number) {
  return Array.from({ length: count }, (_, i) => {
    // Altura pseudo-aleatoria pero determinista, para que el patrón no se
    // vea perfectamente repetitivo.
    const h = 55 + ((i * 37 + seedOffset * 17) % 55)
    const x = i * 60
    const trunkW = 6
    return (
      <g key={i}>
        <polygon points={`${x + 30},${150 - h} ${x + 6},${150 - 18} ${x + 54},${150 - 18}`} fill="currentColor" />
        <polygon
          points={`${x + 30},${150 - h * 0.62} ${x},${150 - 6} ${x + 60},${150 - 6}`}
          fill="currentColor"
        />
        <rect x={x + 30 - trunkW / 2} y={150 - 10} width={trunkW} height={10} fill="currentColor" />
      </g>
    )
  })
}

export function PineSkyline({ className = '', count = 20 }: { className?: string; count?: number }) {
  return (
    <svg
      viewBox={`0 0 ${count * 60} 150`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {pineRow(count, 3)}
    </svg>
  )
}

// Textura de puntos sutil para romper las superficies planas de color (se usa
// como fondo de las cabeceras ilustradas de tarjetas de servicio/blog).
export function DotTexture({ className = '' }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage: 'radial-gradient(currentColor 1.4px, transparent 1.4px)',
        backgroundSize: '18px 18px',
      }}
      aria-hidden="true"
    />
  )
}
