import { useState } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeInput } from '@/components/input'
import { AnimeToggle } from '@/components/toggle'
import { FxProvider } from '@/lib/fx'
import { ReducedMotionProvider } from '@/lib/reduced-motion'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [remember, setRemember] = useState(true)
  const [terms, setTerms] = useState(false)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string>()

  const save = () => {
    setLoading(true)
    setSuccess(false)
    window.setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      window.setTimeout(() => setSuccess(false), 1600)
    }, 900)
  }

  const validateEmail = () => {
    if (!email.includes('@')) setEmailError('Falta la arroba, nakama')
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

          <section className="flex flex-wrap items-center justify-center gap-8">
            <AnimeCheckbox label="Recordarme" checked={remember} onCheckedChange={setRemember} />
            <AnimeCheckbox
              label="Acepto los términos"
              description="Y las explosiones que vienen con ellos"
              checked={terms}
              onCheckedChange={setTerms}
            />
            <AnimeCheckbox indeterminate label="Selección parcial" />
            <AnimeCheckbox size="sm" label="Compacto" defaultChecked />
            <AnimeCheckbox label="Deshabilitado" disabled />
          </section>

          <section className="flex w-full max-w-md flex-col gap-5">
            <AnimeInput label="Nombre" placeholder="Escribe algo..." hint="Sin miedo." />
            <AnimeInput
              label="Email"
              type="email"
              placeholder="tu@correo.com"
              value={email}
              error={emailError}
              onChange={(event) => {
                setEmail(event.target.value)
                setEmailError(undefined)
              }}
              onBlur={validateEmail}
            />
            <AnimeInput label="Contraseña" type="password" size="sm" placeholder="••••••" />
          </section>
        </main>
      </FxProvider>
    </ReducedMotionProvider>
  )
}
