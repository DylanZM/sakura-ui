import { useState } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeToggle } from '@/components/toggle'
import { FxProvider } from '@/lib/fx'
import { ReducedMotionProvider } from '@/lib/reduced-motion'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notifications, setNotifications] = useState(true)

  const save = () => {
    setLoading(true)
    setSuccess(false)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      window.setTimeout(() => setSuccess(false), 1600)
    }, 900)
  }

  return (
    <ReducedMotionProvider>
      <FxProvider>
        <main className="grid min-h-svh place-items-center gap-12 p-8">
          <div className="text-center">
            <h1 className="manga-title text-4xl">Sakura UI</h1>
            <p className="jp mt-2 text-sm text-ink-soft">コンポーネント · アニメ · マンガ</p>
          </div>

          <section className="flex flex-wrap items-center justify-center gap-4">
            <AnimeButton>Confirmar</AnimeButton>
            <AnimeButton variant="secondary">Cancelar</AnimeButton>
            <AnimeButton variant="ghost">Saltar</AnimeButton>
            <AnimeButton variant="danger">Eliminar</AnimeButton>
            <AnimeButton onClick={save} loading={loading} success={success}>
              {loading ? 'Guardando' : success ? 'Guardado' : 'Guardar'}
            </AnimeButton>
          </section>

          <section className="flex flex-wrap items-center justify-center gap-8">
            <AnimeToggle
              label="Notificaciones"
              description="Avisos cuando algo explota"
              checked={notifications}
              onCheckedChange={setNotifications}
            />
            <AnimeToggle label="Modo sigilo" defaultChecked />
            <AnimeToggle size="sm" label="Compacto" />
            <AnimeToggle label="Deshabilitado" disabled />
          </section>
        </main>
      </FxProvider>
    </ReducedMotionProvider>
  )
}
