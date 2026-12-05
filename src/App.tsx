import { useRef } from 'react'
import { FxProvider, useFx } from '@/lib/fx'
import { ReducedMotionProvider } from '@/lib/reduced-motion'

function FxPreview() {
  const { spawnFrom } = useFx()
  const ref = useRef<HTMLButtonElement>(null)

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => {
        spawnFrom(ref.current, { kind: 'burst' })
        spawnFrom(ref.current, { kind: 'sfx', text: 'ドン', offsetY: -64 })
      }}
      className="panel manga-title cursor-pointer px-8 py-4 text-lg transition-transform active:translate-y-0.5 active:shadow-none"
    >
      Probar FX
    </button>
  )
}

export default function App() {
  return (
    <ReducedMotionProvider>
      <FxProvider>
        <main className="grid min-h-svh place-items-center gap-8 p-8">
          <h1 className="manga-title text-4xl">Sakura UI</h1>
          <p className="jp text-sm text-ink-soft">コンポーネント · アニメ · マンガ</p>
          <FxPreview />
        </main>
      </FxProvider>
    </ReducedMotionProvider>
  )
}
