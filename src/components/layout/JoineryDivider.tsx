/**
 * JoineryDivider — the signature finger-joint zigzag motif
 * Echoes a finger joint (joinery notch) used as the section divider sitewide.
 * Replaces plain <hr> rules with a material-world design reference.
 */

interface JoineryDividerProps {
  className?: string;
  inverted?: boolean;
}

export default function JoineryDivider({ className = '', inverted = false }: JoineryDividerProps) {
  const fillColor = inverted ? 'var(--color-ink)' : 'var(--color-bg)';
  const strokeColor = inverted ? 'var(--color-bg)' : 'var(--color-border)';

  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        className="w-full h-6"
        style={{ display: 'block' }}
      >
        {/* Background fill */}
        <rect width="1200" height="24" fill={fillColor} />

        {/* Zigzag notch pattern */}
        <path
          d={generateZigzagPath(1200, 24, 40)}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
        />

        {/* Center accent notch */}
        <path
          d="M560,12 L580,4 L600,12 L620,4 L640,12"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

function generateZigzagPath(width: number, height: number, segmentWidth: number): string {
  const segments = Math.ceil(width / segmentWidth);
  const midY = height / 2;
  const amplitude = height / 3;

  let path = `M0,${midY}`;

  for (let i = 0; i < segments; i++) {
    const x1 = i * segmentWidth + segmentWidth / 2;
    const x2 = (i + 1) * segmentWidth;
    const peakY = i % 2 === 0 ? midY - amplitude : midY + amplitude;

    path += ` L${x1},${peakY} L${x2},${midY}`;
  }

  return path;
}
