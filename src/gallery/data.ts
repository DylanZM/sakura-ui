export interface ComponentMeta {
  id: string
  index: string
  name: string
  jp: string
  tag: string
  description: string
  code: string
  importCode: string
  sourceFile: string
  sourceFiles: string[]
  isNew?: boolean
  isUpdated?: boolean
  disabled?: boolean
}

const allComponents: ComponentMeta[] = [
  {
    id: 'button',
    importCode: `import { AnimeButton } from './components/button'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/button/AnimeButton.tsx',
    sourceFiles: ['../components/button/AnimeButton.tsx'],
    index: '01',
    name: 'Button',
    jp: 'ボタン',
    tag: 'Action',
    description:
      'Squash on press, a burst of particles and an onomatopoeia that lands right on top.',
    code: `<AnimeButton>Confirm</AnimeButton>
<AnimeButton variant="secondary">Cancel</AnimeButton>
<AnimeButton variant="ghost">Skip</AnimeButton>
<AnimeButton variant="danger">Delete</AnimeButton>

<AnimeButton loading={loading} success={success} onClick={save}>
  {success ? 'Saved' : loading ? 'Saving' : 'Save'}
</AnimeButton>`,
  },
  {
    id: 'toggle',
    importCode: `import { AnimeToggle } from './components/toggle'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/toggle/AnimeToggle.tsx',
    sourceFiles: ['../components/toggle/AnimeToggle.tsx'],
    index: '02',
    name: 'Toggle',
    jp: 'トグル',
    tag: 'Form',
    description: 'A spring-loaded switch with an ink splash and a satisfying カチッ.',
    code: `export function ToggleExamples() {
  const [on, setOn] = useState(true)

  return (
    <>
      <AnimeToggle
        label="Notifications"
        description="Get notified about new activity"
        checked={on}
        onCheckedChange={setOn}
      />
      <AnimeToggle size="sm" label="Compact" />
      <AnimeToggle label="Disabled" disabled />
    </>
  )
}`,
  },
  {
    id: 'checkbox',
    importCode: `import { AnimeCheckbox } from './components/checkbox'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/checkbox/AnimeCheckbox.tsx',
    sourceFiles: ['../components/checkbox/AnimeCheckbox.tsx'],
    index: '03',
    name: 'Checkbox',
    jp: 'チェックボックス',
    tag: 'Form',
    description: 'A hand-drawn tick, crystal shards and a proper mixed state.',
    code: `export function CheckboxExamples() {
  const [ok, setOk] = useState(false)

  return (
    <>
      <AnimeCheckbox
        label="I accept the terms"
        description="You can change this at any time"
        checked={ok}
        onCheckedChange={setOk}
      />
      <AnimeCheckbox indeterminate label="Partial selection" />
      <AnimeCheckbox size="sm" label="Compact" defaultChecked />
    </>
  )
}`,
  },
  {
    id: 'input',
    importCode: `import { AnimeInput } from './components/input'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/input/AnimeInput.tsx',
    sourceFiles: ['../components/input/AnimeInput.tsx'],
    index: '04',
    name: 'Input',
    jp: 'インプット',
    tag: 'Form',
    description: 'Ink dust on every keystroke and a ドキッ shake when something goes wrong.',
    code: `export function EmailField() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()

  return (
    <AnimeInput
      label="Email"
      type="email"
      placeholder="you@example.com"
      value={email}
      error={error}
      onChange={(e) => {
        setEmail(e.target.value)
        setError(undefined)
      }}
      onBlur={() => {
        if (!email.includes('@')) setError('Enter a valid email address')
      }}
    />
  )
}`,
  },
  {
    id: 'tabs',
    importCode: `import { AnimeTabs } from './components/tabs'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/tabs/*.tsx',
    sourceFiles: [
      '../components/tabs/AnimeTabs.tsx',
      '../components/tabs/AnimeTabsList.tsx',
      '../components/tabs/AnimeTabsTrigger.tsx',
      '../components/tabs/AnimeTabsContent.tsx',
      '../components/tabs/context.ts',
      '../components/tabs/fx.ts',
    ],
    index: '05',
    name: 'Tabs',
    jp: 'タブ',
    tag: 'Navigation',
    description: 'A spring-sliding indicator, full keyboard support and a ポン on change.',
    code: `<AnimeTabs defaultValue="home">
  <AnimeTabs.List label="Sections">
    <AnimeTabs.Trigger value="home">Home</AnimeTabs.Trigger>
    <AnimeTabs.Trigger value="profile">Profile</AnimeTabs.Trigger>
    <AnimeTabs.Trigger value="settings" disabled>
      Settings
    </AnimeTabs.Trigger>
  </AnimeTabs.List>

  <AnimeTabs.Content value="home">
    <div className="panel p-4">The main workspace view.</div>
  </AnimeTabs.Content>
  <AnimeTabs.Content value="profile">
    <div className="panel p-4">Display name, email and notification settings.</div>
  </AnimeTabs.Content>
</AnimeTabs>`,
  },
  {
    id: 'toast',
    importCode: `import { AnimeToastProvider, useAnimeToast } from './components/toast'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/toast/*.tsx',
    sourceFiles: [
      '../components/toast/AnimeToastProvider.tsx',
      '../components/toast/AnimeToastViewport.tsx',
      '../components/toast/AnimeToastCard.tsx',
      '../components/toast/context.ts',
      '../components/toast/tone.ts',
    ],
    index: '06',
    name: 'Toast',
    jp: 'トースト',
    tag: 'Feedback',
    description: 'Notifications with a seal, a life bar and pause on hover.',
    code: `export function ToastExamples() {
  const { toast } = useAnimeToast()

  return (
    <>
      <AnimeButton
        onClick={() =>
          toast({
            title: 'Changes saved',
            description: 'Your profile is up to date.',
            tone: 'sakura',
          })
        }
      >
        Success
      </AnimeButton>
      <AnimeButton onClick={() => toast('Quick message')}>Quick</AnimeButton>
      <AnimeButton
        onClick={() => toast({ title: 'Request failed', tone: 'beni' })}
      >
        Error
      </AnimeButton>
    </>
  )
}`,
  },
  {
    id: 'dialog',
    isUpdated: true,
    importCode: `import { AnimeDialog } from './components/dialog'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/dialog/AnimeDialog.tsx',
    sourceFiles: ['../components/dialog/AnimeDialog.tsx', '../lib/icons.tsx'],
    index: '07',
    name: 'Dialog',
    jp: 'ダイアログ',
    tag: 'Overlay',
    description:
      'A focused interruption with a paper panel, an ink overlay and a clean exit.',
    code: `export function DialogExample() {
  const [open, setOpen] = useState(false)

  return (
    <AnimeDialog open={open} onOpenChange={setOpen}>
      <AnimeDialog.Trigger asChild>
        <AnimeButton>Open dialog</AnimeButton>
      </AnimeDialog.Trigger>
      <AnimeDialog.Content
        title="Discard changes?"
        description="Unsaved edits will be lost when you close this dialog."
        size="sm"
      >
        <div className="flex justify-end gap-2">
          <AnimeDialog.Close asChild>
            <AnimeButton variant="secondary" size="sm">Keep editing</AnimeButton>
          </AnimeDialog.Close>
          <AnimeDialog.Close asChild>
            <AnimeButton variant="danger" size="sm">Discard</AnimeButton>
          </AnimeDialog.Close>
        </div>
      </AnimeDialog.Content>
    </AnimeDialog>
  )
}`,
  },
  {
    id: 'sheet',
    isUpdated: true,
    importCode: `import { AnimeSheet } from './components/sheet'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/sheet/AnimeSheet.tsx',
    sourceFiles: ['../components/sheet/AnimeSheet.tsx', '../lib/icons.tsx'],
    index: '08',
    name: 'Sheet',
    jp: 'シート',
    tag: 'Overlay',
    description:
      'A side panel for tasks that need context without leaving the page.',
    code: `export function SheetExample() {
  const [open, setOpen] = useState(false)

  return (
    <AnimeSheet open={open} onOpenChange={setOpen}>
      <AnimeSheet.Trigger asChild>
        <AnimeButton variant="secondary">Open sheet</AnimeButton>
      </AnimeSheet.Trigger>
      <AnimeSheet.Content
        side="right"
        title="Project notes"
        description="Keep the page in view while you edit."
      >
        <div className="panel-flat p-4 text-sm">
          Review the open issues and finish the onboarding checklist.
        </div>
        <div className="mt-4 flex justify-end">
          <AnimeSheet.Close asChild>
            <AnimeButton size="sm">Save notes</AnimeButton>
          </AnimeSheet.Close>
        </div>
      </AnimeSheet.Content>
    </AnimeSheet>
  )
}`,
  },
  {
    id: 'select',
    isUpdated: true,
    importCode: `import { AnimeSelect } from './components/select'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/select/AnimeSelect.tsx',
    sourceFiles: ['../components/select/AnimeSelect.tsx', '../lib/icons.tsx'],
    index: '09',
    name: 'Select',
    jp: 'セレクト',
    tag: 'Selection',
    description:
      'A keyboard-friendly select with an ink trigger and a compact popup.',
    code: `export function SelectExample() {
  const [plan, setPlan] = useState('team')

  return (
    <AnimeSelect value={plan} onValueChange={setPlan}>
      <AnimeSelect.Trigger placeholder="Choose a plan" />
      <AnimeSelect.Content>
        <AnimeSelect.Group>
          <AnimeSelect.Label>Plans</AnimeSelect.Label>
          <AnimeSelect.Item value="starter">Starter</AnimeSelect.Item>
          <AnimeSelect.Item value="team">Team</AnimeSelect.Item>
          <AnimeSelect.Item value="business">Business</AnimeSelect.Item>
        </AnimeSelect.Group>
        <AnimeSelect.Separator />
        <AnimeSelect.Item value="enterprise">Enterprise</AnimeSelect.Item>
      </AnimeSelect.Content>
    </AnimeSelect>
  )
}`,
  },
  {
    id: 'radio-group',
    isUpdated: true,
    importCode: `import { AnimeRadioGroup } from './components/radio-group'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/radio-group/AnimeRadioGroup.tsx',
    sourceFiles: ['../components/radio-group/AnimeRadioGroup.tsx'],
    index: '10',
    name: 'Radio group',
    jp: 'ラジオ',
    tag: 'Selection',
    description:
      'Card-like radio choices for longer forms, with a spring-loaded dot.',
    code: `export function RadioGroupExample() {
  const [pace, setPace] = useState('balanced')

  return (
    <AnimeRadioGroup
      value={pace}
      onValueChange={setPace}
      label="Release cadence"
      description="How often should updates ship?"
    >
      <AnimeRadioGroup.Item value="quiet">
        <span className="block font-bold">Weekly</span>
        <span className="mt-0.5 block text-xs text-ink-soft">
          Small, predictable releases every Friday.
        </span>
      </AnimeRadioGroup.Item>
      <AnimeRadioGroup.Item value="balanced">
        <span className="block font-bold">Every two weeks</span>
        <span className="mt-0.5 block text-xs text-ink-soft">
          More scope per release with a short review window.
        </span>
      </AnimeRadioGroup.Item>
    </AnimeRadioGroup>
  )
}`,
  },
  {
    id: 'tooltip',
    isUpdated: true,
    importCode: `import { AnimeTooltip } from './components/tooltip'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/tooltip/AnimeTooltip.tsx',
    sourceFiles: ['../components/tooltip/AnimeTooltip.tsx'],
    index: '11',
    name: 'Tooltip',
    jp: 'ツールチップ',
    tag: 'Context',
    description:
      'A small ink label for contextual hints, with keyboard and touch support.',
    code: `<AnimeTooltip>
  <AnimeTooltip.Trigger asChild>
    <AnimeButton variant="secondary" size="sm">
      Hover or focus
    </AnimeButton>
  </AnimeTooltip.Trigger>
  <AnimeTooltip.Content side="top">
    A small ink label. Keyboard and touch friendly.
  </AnimeTooltip.Content>
</AnimeTooltip>`,
  },
  {
    id: 'popover',
    isUpdated: true,
    importCode: `import { AnimePopover } from './components/popover'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/popover/AnimePopover.tsx',
    sourceFiles: ['../components/popover/AnimePopover.tsx'],
    index: '12',
    name: 'Popover',
    jp: 'ポップオーバー',
    tag: 'Context',
    description:
      'A floating panel for contextual actions and short forms.',
    code: `<AnimePopover>
  <AnimePopover.Trigger asChild>
    <AnimeButton variant="secondary">Open popover</AnimeButton>
  </AnimePopover.Trigger>
  <AnimePopover.Content>
    <p className="manga-title text-xl">Quick actions</p>
    <p className="mt-1 text-xs text-ink-soft">
      A floating panel for contextual controls.
    </p>
    <div className="mt-4 grid gap-2">
      <AnimeButton size="sm">Duplicate panel</AnimeButton>
      <AnimePopover.Close asChild>
        <AnimeButton size="sm" variant="ghost">Cancel</AnimeButton>
      </AnimePopover.Close>
    </div>
  </AnimePopover.Content>
</AnimePopover>`,
  },
  {
    id: 'accordion',
    importCode: `import { AnimeAccordion } from './components/accordion'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/accordion/AnimeAccordion.tsx',
    sourceFiles: ['../components/accordion/AnimeAccordion.tsx'],
    index: '13',
    name: 'Accordion',
    jp: 'アコーディオン',
    tag: 'Disclosure',
    disabled: true,
    description:
      'Collapsible panels with a spring-loaded chevron and a manga panel.',
    code: `<AnimeAccordion defaultValue="one">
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
</AnimeAccordion>`,
  },
  {
    id: 'avatar',
    isUpdated: true,
    importCode: `import { AnimeAvatar } from './components/avatar'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/avatar/AnimeAvatar.tsx',
    sourceFiles: ['../components/avatar/AnimeAvatar.tsx'],
    index: '14',
    name: 'Avatar',
    jp: 'アバター',
    tag: 'Display',
    description: 'A rounded portrait with a spring entrance and status dot.',
    code: `<AnimeAvatar src="/me.png" alt="Dylan" size="lg" status="online" />
<AnimeAvatar fallback="桜" size="md" />`,
  },
  {
    id: 'card',
    isUpdated: true,
    importCode: `import { AnimeCard } from './components/card'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/card/AnimeCard.tsx',
    sourceFiles: ['../components/card/AnimeCard.tsx'],
    index: '15',
    name: 'Card',
    jp: 'カード',
    tag: 'Surface',
    description: 'A manga panel surface with a hover lift and an accent stamp.',
    code: `<AnimeCard title="Release notes" description="What changed in this version." interactive>
  Version 0.2 adds sliders and progress indicators.
</AnimeCard>`,
  },
  {
    id: 'slider',
    importCode: `import { AnimeSlider } from './components/slider'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/slider/AnimeSlider.tsx',
    sourceFiles: ['../components/slider/AnimeSlider.tsx'],
    index: '16',
    name: 'Slider',
    jp: 'スライダー',
    tag: 'Form',
    description: 'A spring thumb that leaves ink speed lines and a シューッ on release.',
    code: `export function SliderExample() {
  const [volume, setVolume] = useState(64)

  return (
    <>
      <AnimeSlider
        label="Volume"
        value={volume}
        onValueChange={setVolume}
        showValue
        hint="Drag or use the arrow keys to adjust."
      />
      <AnimeSlider label="Zoom" size="sm" defaultValue={30} showValue />
      <AnimeSlider label="Locked" defaultValue={40} disabled showValue />
    </>
  )
}`,
  },
  {
    id: 'progress',
    importCode: `import { AnimeProgress } from './components/progress'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/progress/AnimeProgress.tsx',
    sourceFiles: ['../components/progress/AnimeProgress.tsx'],
    index: '17',
    name: 'Progress',
    jp: 'プログレス',
    tag: 'Feedback',
    description: 'A hatched bar or ring that carves forward with chips and a ゴリゴリ.',
    code: `export function ProgressExample() {
  const [value, setValue] = useState(35)

  return (
    <>
      <AnimeProgress label="Upload progress" value={value} hint="Processing your files." />
      <AnimeProgress label="Storage" value={72} tone="sakura" size="sm" />
      <AnimeProgress label="Syncing" indeterminate tone="gold" size="sm" />
      <AnimeProgress variant="circular" label="Storage" value={72} tone="sakura" />
      <AnimeProgress variant="circular" label="Syncing" indeterminate size="sm" />
    </>
  )
}`,
  },
  {
    id: 'codeblock',
    isUpdated: true,
    importCode: `import { AnimeCodeBlock } from './components/codeblock'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/codeblock/AnimeCodeBlock.tsx',
    sourceFiles: ['../components/codeblock/AnimeCodeBlock.tsx'],
    index: '18',
    name: 'Code block',
    jp: 'コード',
    tag: 'Display',
    description:
      'A terminal panel with syntax colour, package-manager tabs and a copy stamp.',
    code: `<AnimeCodeBlock
  label="save.tsx"
  code={source}
  showLineNumbers
  wrap
/>

<AnimeCodeBlock
  code="const mission = 'ready'"
  language="ts"
  showLineNumbers={false}
/>`,
  },
  {
    id: 'segmented',
    importCode: `import { AnimeSegmented } from './components/segmented'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/segmented/AnimeSegmented.tsx',
    sourceFiles: ['../components/segmented/AnimeSegmented.tsx'],
    index: '19',
    name: 'Segmented',
    jp: 'セグメント',
    tag: 'Navigation',
    description:
      'A sliding pill that dashes between options with wind ribbons and a シュンッ.',
    isNew: true,
    code: `export function SegmentedExample() {
  const [view, setView] = useState('all')

  return (
    <AnimeSegmented
      value={view}
      onValueChange={setView}
      options={[
        { value: 'all', label: 'All' },
        { value: 'fx', label: 'FX' },
        { value: 'genga', label: 'Genga' },
        { value: 'ui', label: 'UI' },
      ]}
    />
  )
}`,
  },
  {
    id: 'rating',
    importCode: `import { AnimeRating } from './components/rating'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/rating/AnimeRating.tsx',
    sourceFiles: ['../components/rating/AnimeRating.tsx'],
    index: '20',
    name: 'Rating',
    jp: 'レーティング',
    tag: 'Feedback',
    description:
      'Five stars that charge on hover, slash into place with a シャラン and nova on five.',
    isNew: true,
    code: `export function RatingExample() {
  const [rating, setRating] = useState(4)

  return (
    <>
      <AnimeRating label="Empty" variant="disabled" />
      <AnimeRating
        label="Rating"
        value={rating}
        onValueChange={setRating}
        hint={\`\${rating} of 5 stars\`}
      />
      <AnimeRating label="Locked" variant="locked" />
    </>
  )
}`,
  },
  {
    id: 'otp',
    importCode: `import { AnimeOTP } from './components/otp'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/otp/AnimeOTP.tsx',
    sourceFiles: ['../components/otp/AnimeOTP.tsx'],
    index: '21',
    name: 'OTP input',
    jp: 'ワンタイム',
    tag: 'Form',
    description:
      'A combo-chain code input with lightning links and a ピッピッ finisher.',
    isNew: true,
    code: `export function OTPExample() {
  const [code, setCode] = useState('')

  return (
    <AnimeOTP
      label="Verification code"
      value={code}
      onValueChange={setCode}
      hint="Enter the 4-digit code sent to your device."
      onComplete={(value) => console.log('Verified', value)}
    />
  )
}`,
  },
  {
    id: 'copy',
    importCode: `import { AnimeCopyPill } from './components/copy'
import './components/sakura-ui/index.css'`,
    sourceFile: 'src/components/copy/AnimeCopyPill.tsx',
    sourceFiles: ['../components/copy/AnimeCopyPill.tsx'],
    index: '22',
    name: 'Copy pill',
    jp: 'コピー',
    tag: 'Action',
    description:
      'A copy-to-clipboard pill with an impact flash, debris cubes and a カシャッ.',
    isNew: true,
    code: `<AnimeCopyPill value="npm i @dylanzm/sakura-ui" />`,
  },
]

export const components = allComponents.filter((component) => !component.disabled)

export const requirementsCode = `npm install tailwindcss @tailwindcss/vite`

export const installCode = `import { AnimeButton } from './components/button'
import { AnimeCheckbox } from './components/checkbox'
import { AnimeInput } from './components/input'
import { AnimeTabs } from './components/tabs'
import { AnimeToggle } from './components/toggle'
import { AnimeToastProvider } from './components/toast'
import { FxProvider } from './components/sakura-ui/lib/fx'
import { ReducedMotionProvider } from './components/sakura-ui/lib/reduced-motion'
import { ThemeProvider } from './components/sakura-ui/lib/theme'
import './components/sakura-ui/index.css'

export function Root() {
  return (
    <ThemeProvider>
      <ReducedMotionProvider>
        <FxProvider>
          <AnimeToastProvider>
            <App />
          </AnimeToastProvider>
        </FxProvider>
      </ReducedMotionProvider>
    </ThemeProvider>
  )
}`

export const navSections = [
  { id: 'components', label: 'Overview' },
  ...components.map((component) => ({
    id: component.id,
    label: `${component.index} ${component.name}`,
  })),
  { id: 'get-started', label: 'Setup' },
]

export const sectionIds = navSections.map((section) => section.id)
