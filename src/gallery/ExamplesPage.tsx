import { useState, type FormEvent } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeInput } from '@/components/input'
import { AnimeTabs } from '@/components/tabs'
import { AnimeToggle } from '@/components/toggle'
import { useAnimeToast } from '@/components/toast'
import { Reveal, RevealStagger } from './Reveal'
import { revealItem } from './revealVariants'
import { motion } from 'motion/react'

export function ExamplesPage() {
  const [tab, setTab] = useState('overview')
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [remember, setRemember] = useState(true)
  const [alerts, setAlerts] = useState(true)
  const { toast } = useAnimeToast()

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.includes('@')) {
      setError('Missing the @, friend')
      return
    }
    setError(undefined)
    toast({
      title: 'Signed in',
      description: 'Your dashboard is ready.',
      tone: 'accent',
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <Reveal>
      <header className="border-b-2 border-line pb-5">
        <h1 className="manga-title text-5xl sm:text-6xl">Examples</h1>
        <p className="jp mt-2 text-[11px] tracking-[0.3em] text-ink-soft">作例</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          The primitives are meant to be composed. These panels show the same controls doing real
          work: navigation, forms and feedback.
        </p>
      </header>
      </Reveal>

      <RevealStagger className="mt-8 grid gap-4 xl:grid-cols-2">
        <motion.article variants={revealItem} className="panel p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 border-b-2 border-line pb-3">
            <div>
              <h2 className="manga-title text-2xl">Sprint overview</h2>
              <p className="jp text-[10px] tracking-[0.2em] text-ink-soft">計画</p>
            </div>
            <span className="rounded-full border-2 border-line bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              On track
            </span>
          </div>

          <AnimeTabs value={tab} onValueChange={setTab} className="mt-4">
            <AnimeTabs.List label="Overview sections">
              <AnimeTabs.Trigger value="overview">Overview</AnimeTabs.Trigger>
              <AnimeTabs.Trigger value="team">Team</AnimeTabs.Trigger>
              <AnimeTabs.Trigger value="budget">Budget</AnimeTabs.Trigger>
            </AnimeTabs.List>

            <AnimeTabs.Content value="overview">
              <div className="panel-flat p-4 text-sm">
                <p className="font-bold">The launch checklist</p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">
                  Three tasks remain before the release. Review them before the end of the day.
                </p>
              </div>
            </AnimeTabs.Content>
            <AnimeTabs.Content value="team">
              <div className="panel-flat p-4 text-sm">
                <p className="font-bold">Three seats filled</p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">
                  Design, engineering and support are covered. One seat is still open.
                </p>
              </div>
            </AnimeTabs.Content>
            <AnimeTabs.Content value="budget">
              <div className="panel-flat flex items-center justify-between gap-3 p-4 text-sm">
                <span>
                  <span className="block font-bold">98% of the monthly budget used</span>
                  <span className="text-xs text-ink-soft">Spend resets on the first.</span>
                </span>
                <AnimeButton
                  size="sm"
                  onClick={() =>
                    toast({
                      title: 'Approved',
                      description: 'The budget is locked in for this month.',
                      tone: 'gold',
                      icon: '★',
                    })
                  }
                >
                  Approve
                </AnimeButton>
              </div>
            </AnimeTabs.Content>
          </AnimeTabs>
        </motion.article>

        <motion.article variants={revealItem} className="panel p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 border-b-2 border-line pb-3">
            <div>
              <h2 className="manga-title text-2xl">Sign in</h2>
              <p className="jp text-[10px] tracking-[0.2em] text-ink-soft">ログイン</p>
            </div>
            <span className="jp grid size-9 place-items-center rounded-lg border-2 border-line bg-accent text-lg font-black text-accent-ink shadow-manga-sm">
              桜
            </span>
          </div>

          <form onSubmit={submit} className="mt-4 grid gap-4">
            <AnimeInput
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              error={error}
              onChange={(event) => {
                setEmail(event.target.value)
                setError(undefined)
              }}
              hint="We only use it for account updates."
            />
            <AnimeInput label="Password" type="password" placeholder="••••••" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <AnimeCheckbox
                label="Remember me"
                checked={remember}
                onCheckedChange={setRemember}
              />
              <AnimeButton type="submit">Sign in</AnimeButton>
            </div>
          </form>
        </motion.article>

        <motion.article variants={revealItem} className="panel p-5 sm:p-6 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-line pb-3">
            <div>
              <h2 className="manga-title text-2xl">Notifications</h2>
              <p className="jp text-[10px] tracking-[0.2em] text-ink-soft">通知</p>
            </div>
            <AnimeToggle
              label="Alerts"
              checked={alerts}
              onCheckedChange={setAlerts}
              size="sm"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <AnimeButton
              disabled={!alerts}
              onClick={() =>
                toast({
                  title: 'Changes saved',
                  description: 'Your profile is up to date.',
                  tone: 'accent',
                })
              }
            >
              Success
            </AnimeButton>
            <AnimeButton
              variant="danger"
              disabled={!alerts}
              onClick={() =>
                toast({
                  title: 'Request failed',
                  description: 'Check your connection and try again.',
                  tone: 'beni',
                })
              }
            >
              Error
            </AnimeButton>
            <AnimeButton
              variant="secondary"
              disabled={!alerts}
              onClick={() =>
                toast({
                  title: 'Plan upgraded',
                  description: "You're now on the Team plan.",
                  tone: 'gold',
                  icon: '★',
                })
              }
            >
              Upgrade
            </AnimeButton>
            <AnimeButton
              variant="ghost"
              disabled={!alerts}
              onClick={() =>
                toast({
                  title: 'Workspace update',
                  description: 'The new dashboard is live for everyone.',
                  tone: 'lavender',
                })
              }
            >
              Update
            </AnimeButton>
          </div>
        </motion.article>
      </RevealStagger>
    </div>
  )
}
