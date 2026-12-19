/** Floating glowing sparks, like diya embers. Deterministic values, so server and client HTML match. */
export default function Embers({ count = 16 }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="ember absolute bottom-[-10px] rounded-full bg-marigold shadow-[0_0_12px_3px_#ffc24799]"
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            width: 3 + (i % 3) * 2,
            height: 3 + (i % 3) * 2,
            '--t': `${8 + (i % 6) * 1.6}s`,
            '--d': `${-(i * 1.3)}s`,
            '--dx': `${((i % 5) - 2) * 36}px`,
          }}
        />
      ))}
    </div>
  )
}
