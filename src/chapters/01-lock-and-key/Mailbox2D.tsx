import { motion } from 'framer-motion'

/** 3D를 쓸 수 없을 때의 우체통 그림. 조작은 화면의 버튼으로 한다. */
export function Mailbox2D({ letterCount, open, shakeKey, label }: { letterCount: number; open: boolean; shakeKey: number; label: string }) {
  return (
    <svg viewBox="0 0 320 300" className="mx-auto h-full max-h-[420px] w-full" role="img" aria-label={label}>
      <rect x="152" y="210" width="16" height="80" className="fill-muted" />
      <rect x="80" y="40" width="160" height="180" rx="12" className="fill-ink" />
      {/* 투입구 */}
      <rect x="110" y="70" width="100" height="9" rx="3" className="fill-key stroke-paper" strokeWidth="1" />
      {/* 열린 문 안쪽과 편지 */}
      {open && (
        <g>
          <rect x="100" y="110" width="120" height="90" className="fill-key" />
          {Array.from({ length: Math.min(letterCount, 5) }, (_, i) => (
            <rect key={i} x={122 + i * 4} y={176 - i * 10} width="70" height="20" rx="2" className="fill-paper" />
          ))}
        </g>
      )}
      <motion.g
        key={shakeKey}
        initial={false}
        animate={shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
        transition={{ duration: 0.45 }}
      >
        {open ? (
          <rect x="40" y="110" width="58" height="90" rx="4" className="fill-muted" />
        ) : (
          <g>
            <rect x="100" y="110" width="120" height="90" rx="4" className="fill-muted" />
            <circle cx="200" cy="155" r="8" className="fill-lattice" />
            <rect x="198.5" y="151" width="3" height="8" className="fill-key" />
          </g>
        )}
      </motion.g>
    </svg>
  )
}
