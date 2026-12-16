import { useState, useEffect, type ReactNode } from 'react'
import { AnimeAccordion } from '@/components/accordion'
import { AnimeAvatar } from '@/components/avatar'
import { AnimeButton } from '@/components/button'
import { AnimeCard } from '@/components/card'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeInput } from '@/components/input'
import { AnimeSlider } from '@/components/slider'
import { AnimeProgress } from '@/components/progress'
import { AnimeTabs } from '@/components/tabs'
import { AnimeToggle } from '@/components/toggle'
import { AnimeCodeBlock } from '@/components/codeblock'
import { AnimeSegmented } from '@/components/segmented'
import { AnimeRating } from '@/components/rating'
import { AnimeOTP } from '@/components/otp'
import { AnimeCopyPill } from '@/components/copy'
import type { AnimeToastOptions } from '@/components/toast/context'
import { Section } from './Section'
import {
  DialogExample,
  PopoverExample,
  RadioGroupExample,
  SelectExample,
  SheetExample,
  TooltipExample,
} from './CompositionExamples'
import { components, type ComponentMeta } from './data'

export interface DemoContext {
  loading: boolean
  success: boolean
  save: () => void
  notifications: boolean
  setNotifications: (value: boolean) => void
  remember: boolean
  setRemember: (value: boolean) => void
  terms: boolean
  setTerms: (value: boolean) => void
  email: string
  setEmail: (value: string) => void
  emailError?: string
  setEmailError: (value: string | undefined) => void
  toast: (options: AnimeToastOptions | string) => string
}

function ComponentSection({ meta, children }: { meta: ComponentMeta; children: ReactNode }) {
  return (
    <Section
      id={meta.id}
      index={meta.index}
      title={meta.name}
      jp={meta.jp}
      tag={meta.tag}
      description={meta.description}
      code={meta.code}
      importCode={meta.importCode}
      sourceFile={meta.sourceFile}
      sourceFiles={meta.sourceFiles}
      isNew={meta.isNew}
      isUpdated={meta.isUpdated}
    >
      {children}
    </Section>
  )
}

function TabsExample() {
  const [tab, setTab] = useState('home')
  return (
    <AnimeTabs value={tab} onValueChange={setTab}>
      <AnimeTabs.List label="Sections">
        <AnimeTabs.Trigger value="home">Home</AnimeTabs.Trigger>
        <AnimeTabs.Trigger value="profile">Profile</AnimeTabs.Trigger>
        <AnimeTabs.Trigger value="settings" disabled>
          Settings
        </AnimeTabs.Trigger>
      </AnimeTabs.List>

      <AnimeTabs.Content value="home" animate={false} keepMounted>
        <div className="panel p-4 text-sm">
          The main workspace view. Switch tabs with the arrow keys.
        </div>
      </AnimeTabs.Content>
      <AnimeTabs.Content value="profile" animate={false} keepMounted>
        <div className="panel p-4 text-sm">
          Display name, email and notification settings.
        </div>
      </AnimeTabs.Content>
    </AnimeTabs>
  )
}

function SliderExample() {
  const [volume, setVolume] = useState(64)
  const [zoom, setZoom] = useState(30)

  return (
    <div className="flex flex-col gap-6">
      <AnimeSlider
        label="Volume"
        value={volume}
        onValueChange={setVolume}
        showValue
        hint="Drag or use the arrow keys to adjust."
      />
      <AnimeSlider
        label="Zoom"
        size="sm"
        value={zoom}
        onValueChange={setZoom}
        showValue
        formatValue={(value) => `${value}%`}
      />
      <AnimeSlider label="Locked" defaultValue={40} disabled showValue />
    </div>
  )
}

function ProgressExample() {
  const [progress, setProgress] = useState(18)

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((value) => (value >= 100 ? 0 : Math.min(100, value + 9)))
    }, 900)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex flex-col gap-5">
      <AnimeProgress
        label="Upload progress"
        value={progress}
        hint="Processing your files in the background."
      />
      <div className="flex flex-col gap-3">
        <AnimeProgress label="Storage" value={72} tone="sakura" size="sm" showValue={false} />
        <AnimeProgress label="Syncing" indeterminate tone="gold" size="sm" />
      </div>
      <div className="flex flex-wrap items-center gap-6">
        <AnimeProgress variant="circular" label="Storage" value={progress} tone="sakura" size="md" />
        <AnimeProgress variant="circular" label="Syncing" indeterminate tone="gold" size="sm" />
        <AnimeProgress variant="circular" label="Complete" value={72} size="lg" />
      </div>
    </div>
  )
}


function SegmentedExample() {
  const [view, setView] = useState('all')
  return (
    <div className="flex flex-col gap-4">
      <AnimeSegmented
        value={view}
        onValueChange={setView}
        label="Gallery filter"
        options={[
          { value: 'all', label: 'All' },
          { value: 'fx', label: 'FX' },
          { value: 'genga', label: 'Genga' },
          { value: 'ui', label: 'UI' },
        ]}
      />
      <p className="text-xs text-ink-soft">
        Active view: <span className="font-bold text-ink">{view}</span>
      </p>
    </div>
  )
}

function RatingExample() {
  const [rating, setRating] = useState(4)
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <AnimeRating label="Empty disabled rating" variant="disabled" hint="No stars, disabled." />
        <AnimeRating
          label="Rating"
          value={rating}
          onValueChange={setRating}
          hint={`${rating} of 5 stars`}
        />
        <AnimeRating
          label="Locked five-star rating"
          variant="locked"
          hint="Five stars, locked."
        />
      </div>
    </div>
  )
}

function OTPExample() {
  const [code, setCode] = useState('')
  return (
    <AnimeOTP
      label="Verification code"
      value={code}
      onValueChange={setCode}
      hint="Enter the 4-digit code sent to your device."
      onComplete={(value) => {
        if (value.length === 4) setCode(value)
      }}
    />
  )
}

function CopyExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AnimeCopyPill value="npm i @dylanzm/sakura-ui" />
    </div>
  )
}

export function ComponentDemo({ slug, ctx }: { slug: string | undefined; ctx: DemoContext }) {
  if (!slug || slug === 'components' || slug === 'get-started') return null
  const meta = components.find((component) => component.id === slug)
  if (!meta) return null

  switch (slug) {
    case 'button':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <AnimeButton>Confirm</AnimeButton>
              <AnimeButton variant="secondary">Cancel</AnimeButton>
              <AnimeButton variant="ghost">Skip</AnimeButton>
              <AnimeButton variant="danger">Delete</AnimeButton>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <AnimeButton size="sm">Small</AnimeButton>
              <AnimeButton size="md">Medium</AnimeButton>
              <AnimeButton size="lg">Large</AnimeButton>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <AnimeButton onClick={ctx.save} loading={ctx.loading} success={ctx.success}>
                {ctx.loading ? 'Saving' : ctx.success ? 'Saved' : 'Save'}
              </AnimeButton>
              <AnimeButton disabled>Disabled</AnimeButton>
            </div>
          </div>
        </ComponentSection>
      )
    case 'toggle':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-col gap-5">
            <AnimeToggle
              label="Notifications"
              description="Get notified about new activity"
              checked={ctx.notifications}
              onCheckedChange={ctx.setNotifications}
            />
            <AnimeToggle label="Stealth mode" defaultChecked />
            <div className="flex flex-wrap items-center gap-6">
              <AnimeToggle size="sm" label="Compact" />
              <AnimeToggle label="Disabled" disabled />
            </div>
          </div>
        </ComponentSection>
      )
    case 'checkbox':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-col gap-5">
            <AnimeCheckbox
              label="Remember me"
              checked={ctx.remember}
              onCheckedChange={ctx.setRemember}
            />
            <AnimeCheckbox
              label="I accept the terms"
              description="You can change this at any time"
              checked={ctx.terms}
              onCheckedChange={ctx.setTerms}
            />
            <div className="flex flex-wrap items-center gap-6">
              <AnimeCheckbox indeterminate label="Partial selection" />
              <AnimeCheckbox size="sm" label="Compact" defaultChecked />
              <AnimeCheckbox label="Disabled" disabled />
            </div>
          </div>
        </ComponentSection>
      )
    case 'input':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-col gap-5">
            <AnimeInput label="Name" placeholder="Type something..." hint="Shown on your profile." />
            <AnimeInput
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={ctx.email}
              error={ctx.emailError}
              onChange={(event) => {
                ctx.setEmail(event.target.value)
                ctx.setEmailError(undefined)
              }}
              onBlur={() => {
                if (!ctx.email.includes('@')) ctx.setEmailError('Enter a valid email address')
              }}
            />
            <AnimeInput label="Password" type="password" size="sm" placeholder="••••••" />
          </div>
        </ComponentSection>
      )
    case 'tabs':
      return (
        <ComponentSection meta={meta}>
          <TabsExample />
        </ComponentSection>
      )
    case 'toast':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-wrap items-center gap-3">
            <AnimeButton
              variant="secondary"
              onClick={() =>
                ctx.toast({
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
              onClick={() =>
                ctx.toast({
                  title: 'Request failed',
                  description: 'Check your connection and try again.',
                  tone: 'beni',
                })
              }
            >
              Error
            </AnimeButton>
            <AnimeButton
              variant="ghost"
              onClick={() =>
                ctx.toast({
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
              onClick={() =>
                ctx.toast({
                  title: 'Workspace update',
                  description: 'The new dashboard is live for everyone.',
                  tone: 'lavender',
                })
              }
            >
              Message
            </AnimeButton>
          </div>
        </ComponentSection>
      )
    case 'dialog':
      return (
        <ComponentSection meta={meta}>
          <DialogExample />
        </ComponentSection>
      )
    case 'sheet':
      return (
        <ComponentSection meta={meta}>
          <SheetExample />
        </ComponentSection>
      )
    case 'select':
      return (
        <ComponentSection meta={meta}>
          <SelectExample />
        </ComponentSection>
      )
    case 'radio-group':
      return (
        <ComponentSection meta={meta}>
          <RadioGroupExample />
        </ComponentSection>
      )
    case 'tooltip':
      return (
        <ComponentSection meta={meta}>
          <TooltipExample />
        </ComponentSection>
      )
    case 'popover':
      return (
        <ComponentSection meta={meta}>
          <PopoverExample />
        </ComponentSection>
      )
    case 'accordion':
      return (
        <ComponentSection meta={meta}>
          <AnimeAccordion defaultValue="one">
            <AnimeAccordion.Item value="one">
              <AnimeAccordion.Trigger>First panel</AnimeAccordion.Trigger>
              <AnimeAccordion.Content>
                Each panel opens and closes with a spring animation.
              </AnimeAccordion.Content>
            </AnimeAccordion.Item>
            <AnimeAccordion.Item value="two">
              <AnimeAccordion.Trigger>Second panel</AnimeAccordion.Trigger>
              <AnimeAccordion.Content>
                Open one item at a time, or allow several.
              </AnimeAccordion.Content>
            </AnimeAccordion.Item>
          </AnimeAccordion>
        </ComponentSection>
      )
    case 'avatar':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-wrap items-center gap-4">
            <AnimeAvatar size="sm" fallback="桜" />
            <AnimeAvatar size="md" fallback="AK" status="online" />
            <AnimeAvatar size="lg" fallback="ME" status="busy" />
            <AnimeAvatar size="xl" fallback="UI" status="offline" />
          </div>
        </ComponentSection>
      )
    case 'card':
      return (
        <ComponentSection meta={meta}>
          <div className="grid gap-4 sm:grid-cols-2">
            <AnimeCard title="Release notes" description="What changed in this version." interactive>
              Version 0.2 adds sliders and progress indicators.
            </AnimeCard>
            <AnimeCard title="Usage this month" variant="accent">
              You've used 62% of your monthly limit.
            </AnimeCard>
          </div>
        </ComponentSection>
      )
    case 'slider':
      return (
        <ComponentSection meta={meta}>
          <SliderExample />
        </ComponentSection>
      )
    case 'progress':
      return (
        <ComponentSection meta={meta}>
          <ProgressExample />
        </ComponentSection>
      )
    case 'codeblock':
      return (
        <ComponentSection meta={meta}>
          <div className="flex flex-col gap-5">
            <AnimeCodeBlock
              label="save.tsx"
              language="tsx"
              showLineNumbers
              code={`import { AnimeButton } from './components/button'\n\nexport function Save() {\n  return <AnimeButton onClick={save}>Save</AnimeButton>\n}`}
            />
          </div>
        </ComponentSection>
      )
    case 'segmented':
      return (
        <ComponentSection meta={meta}>
          <SegmentedExample />
        </ComponentSection>
      )
    case 'rating':
      return (
        <ComponentSection meta={meta}>
          <RatingExample />
        </ComponentSection>
      )
    case 'otp':
      return (
        <ComponentSection meta={meta}>
          <OTPExample />
        </ComponentSection>
      )
    case 'copy':
      return (
        <ComponentSection meta={meta}>
          <CopyExample />
        </ComponentSection>
      )
    default:
      return null
  }
}
