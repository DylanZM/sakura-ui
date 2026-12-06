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
}

export const components: ComponentMeta[] = [
  {
    id: 'button',
    importCode: `import { AnimeButton } from 'sakura-ui'
import 'sakura-ui/style.css'`,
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
    importCode: `import { AnimeToggle } from 'sakura-ui'
import 'sakura-ui/style.css'`,
    sourceFile: 'src/components/toggle/AnimeToggle.tsx',
    sourceFiles: ['../components/toggle/AnimeToggle.tsx'],
    index: '02',
    name: 'Toggle',
    jp: 'トグル',
    tag: 'Form',
    description: 'A spring-loaded switch with an ink splash and a satisfying カチッ.',
    code: `const [on, setOn] = useState(true)

<AnimeToggle
  label="Notifications"
  description="Alerts when something explodes"
  checked={on}
  onCheckedChange={setOn}
/>
<AnimeToggle size="sm" label="Compact" />
<AnimeToggle label="Disabled" disabled />`,
  },
  {
    id: 'checkbox',
    importCode: `import { AnimeCheckbox } from 'sakura-ui'
import 'sakura-ui/style.css'`,
    sourceFile: 'src/components/checkbox/AnimeCheckbox.tsx',
    sourceFiles: ['../components/checkbox/AnimeCheckbox.tsx'],
    index: '03',
    name: 'Checkbox',
    jp: 'チェックボックス',
    tag: 'Form',
    description: 'A hand-drawn tick, crystal shards and a proper mixed state.',
    code: `const [ok, setOk] = useState(false)

<AnimeCheckbox
  label="I accept the terms"
  description="And the explosions that come with them"
  checked={ok}
  onCheckedChange={setOk}
/>
<AnimeCheckbox indeterminate label="Partial selection" />
<AnimeCheckbox size="sm" label="Compact" defaultChecked />`,
  },
  {
    id: 'input',
    importCode: `import { AnimeInput } from 'sakura-ui'
import 'sakura-ui/style.css'`,
    sourceFile: 'src/components/input/AnimeInput.tsx',
    sourceFiles: ['../components/input/AnimeInput.tsx'],
    index: '04',
    name: 'Input',
    jp: 'インプット',
    tag: 'Form',
    description: 'Ink dust on every keystroke and a ドキッ shake when something goes wrong.',
    code: `const [email, setEmail] = useState('')
const [error, setError] = useState<string>()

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
    if (!email.includes('@')) setError('Missing the @, friend')
  }}
/>`,
  },
  {
    id: 'tabs',
    importCode: `import { AnimeTabs } from 'sakura-ui'
import 'sakura-ui/style.css'`,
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
    <div className="panel p-4">Welcome to the village.</div>
  </AnimeTabs.Content>
  <AnimeTabs.Content value="profile">
    <div className="panel p-4">Level 42, chakra at max.</div>
  </AnimeTabs.Content>
</AnimeTabs>`,
  },
  {
    id: 'toast',
    importCode: `import { AnimeToastProvider, useAnimeToast } from 'sakura-ui'
import 'sakura-ui/style.css'`,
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
    code: `const { toast } = useAnimeToast()

toast({
  title: 'Mission complete!',
  description: 'You earned 120 XP.',
  tone: 'sakura',
})

toast('Quick message')
toast({ title: 'Not enough chakra', tone: 'beni' })`,
  },
]

export const installCode = `import {
  AnimeButton,
  AnimeCheckbox,
  AnimeInput,
  AnimeTabs,
  AnimeToastProvider,
  AnimeToggle,
  FxProvider,
  ReducedMotionProvider,
} from 'sakura-ui'
import 'sakura-ui/style.css'

export function Root() {
  return (
    <ReducedMotionProvider>
      <FxProvider>
        <AnimeToastProvider>
          <App />
        </AnimeToastProvider>
      </FxProvider>
    </ReducedMotionProvider>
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
