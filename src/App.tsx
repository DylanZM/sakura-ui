import { AnimeToastProvider } from '@/components/toast'
import { FxProvider } from '@/lib/fx'
import { ReducedMotionProvider } from '@/lib/reduced-motion'
import { Gallery } from '@/gallery/Gallery'

export default function App() {
  return (
    <ReducedMotionProvider>
      <FxProvider>
        <AnimeToastProvider>
          <Gallery />
        </AnimeToastProvider>
      </FxProvider>
    </ReducedMotionProvider>
  )
}
