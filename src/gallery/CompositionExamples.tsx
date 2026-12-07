import { useState } from 'react'
import { AnimeButton } from '@/components/button'
import { AnimeCheckbox } from '@/components/checkbox'
import { AnimeDialog } from '@/components/dialog'
import { AnimePopover } from '@/components/popover'
import { AnimeRadioGroup } from '@/components/radio-group'
import { AnimeSelect } from '@/components/select'
import { AnimeSheet } from '@/components/sheet'
import { AnimeTooltip } from '@/components/tooltip'

export function DialogExample() {
  const [open, setOpen] = useState(false)
  const [notify, setNotify] = useState(true)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AnimeDialog open={open} onOpenChange={setOpen}>
        <AnimeDialog.Trigger asChild>
          <AnimeButton>Open dialog</AnimeButton>
        </AnimeDialog.Trigger>
        <AnimeDialog.Content
          title="Abort the mission?"
          description="The bridge scroll will be lost, but the village keeps the ink."
          size="sm"
        >
          <AnimeCheckbox
            label="Tell the team"
            description="Send a quick note before closing."
            checked={notify}
            onCheckedChange={setNotify}
          />
          <div className="mt-5 flex justify-end gap-2">
            <AnimeDialog.Close asChild>
              <AnimeButton variant="secondary" size="sm">
                Stay
              </AnimeButton>
            </AnimeDialog.Close>
            <AnimeDialog.Close asChild>
              <AnimeButton variant="danger" size="sm">
                Abort
              </AnimeButton>
            </AnimeDialog.Close>
          </div>
        </AnimeDialog.Content>
      </AnimeDialog>
      <span className="text-xs text-ink-soft">
        Controlled with <code className="font-bold text-ink">open</code> and{' '}
        <code className="font-bold text-ink">onOpenChange</code>.
      </span>
    </div>
  )
}

export function SheetExample() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AnimeSheet open={open} onOpenChange={setOpen}>
        <AnimeSheet.Trigger asChild>
          <AnimeButton variant="secondary">Open sheet</AnimeButton>
        </AnimeSheet.Trigger>
        <AnimeSheet.Content
          side="right"
          title="Mission notes"
          description="Keep the page in view while you edit."
        >
          <div className="grid gap-3">
            {[
              ['Bridge route', 'Cross before the bell.'],
              ['Team', 'Scout, blade, cartographer.'],
              ['Risk', 'Fog and one very slippery rope.'],
            ].map(([title, text]) => (
              <div key={title} className="panel-flat p-3.5">
                <p className="text-sm font-bold">{title}</p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <AnimeSheet.Close asChild>
              <AnimeButton variant="secondary" size="sm">
                Close
              </AnimeButton>
            </AnimeSheet.Close>
            <AnimeSheet.Close asChild>
              <AnimeButton size="sm">Save notes</AnimeButton>
            </AnimeSheet.Close>
          </div>
        </AnimeSheet.Content>
      </AnimeSheet>
      <span className="text-xs text-ink-soft">
        Try <code className="font-bold text-ink">side=&quot;left&quot;</code> or{' '}
        <code className="font-bold text-ink">side=&quot;bottom&quot;</code>.
      </span>
    </div>
  )
}

export function SelectExample() {
  const [rank, setRank] = useState('chunin')

  return (
    <div className="grid max-w-sm gap-4">
      <label className="grid gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
          Mission rank
        </span>
        <AnimeSelect value={rank} onValueChange={setRank}>
          <AnimeSelect.Trigger placeholder="Choose a rank" />
          <AnimeSelect.Content>
            <AnimeSelect.Group>
              <AnimeSelect.Label>Village registry</AnimeSelect.Label>
              <AnimeSelect.Item value="genin">Genin · entry squad</AnimeSelect.Item>
              <AnimeSelect.Item value="chunin">Chunin · field lead</AnimeSelect.Item>
              <AnimeSelect.Item value="jonin">Jonin · solo blade</AnimeSelect.Item>
            </AnimeSelect.Group>
            <AnimeSelect.Separator />
            <AnimeSelect.Item value="hokage">Hokage · final word</AnimeSelect.Item>
          </AnimeSelect.Content>
        </AnimeSelect>
      </label>
      <p className="text-xs text-ink-soft">
        Selected: <span className="font-bold text-ink">{rank}</span>
      </p>
    </div>
  )
}

export function RadioGroupExample() {
  const [pace, setPace] = useState('balanced')

  return (
    <AnimeRadioGroup
      value={pace}
      onValueChange={setPace}
      label="Mission tempo"
      description="How much risk should the squad take?"
      className="max-w-md"
    >
      <AnimeRadioGroup.Item value="quiet">
        <span className="block font-bold">Quiet infiltration</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          Slow, clean and almost invisible.
        </span>
      </AnimeRadioGroup.Item>
      <AnimeRadioGroup.Item value="balanced">
        <span className="block font-bold">Balanced run</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          A little noise, a lot of progress.
        </span>
      </AnimeRadioGroup.Item>
      <AnimeRadioGroup.Item value="loud">
        <span className="block font-bold">Full anime entrance</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          Sparks, speed lines and no regrets.
        </span>
      </AnimeRadioGroup.Item>
    </AnimeRadioGroup>
  )
}

export function TooltipExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AnimeTooltip>
        <AnimeTooltip.Trigger asChild>
          <AnimeButton variant="secondary" size="sm">
            Hover or focus
          </AnimeButton>
        </AnimeTooltip.Trigger>
        <AnimeTooltip.Content side="top">
          A small ink label. Keyboard and touch friendly.
        </AnimeTooltip.Content>
      </AnimeTooltip>
      <AnimeTooltip delayDuration={0}>
        <AnimeTooltip.Trigger asChild>
          <AnimeButton variant="ghost" size="sm">
            Instant hint
          </AnimeButton>
        </AnimeTooltip.Trigger>
        <AnimeTooltip.Content side="right">
          No delay for the impatient.
        </AnimeTooltip.Content>
      </AnimeTooltip>
    </div>
  )
}

export function PopoverExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AnimePopover>
        <AnimePopover.Trigger asChild>
          <AnimeButton variant="secondary">Open popover</AnimeButton>
        </AnimePopover.Trigger>
        <AnimePopover.Content>
          <p className="manga-title text-xl">Quick actions</p>
          <p className="mt-1 text-xs leading-snug text-ink-soft">
            A floating panel for contextual controls.
          </p>
          <div className="mt-4 grid gap-2">
            <AnimeButton size="sm">Duplicate panel</AnimeButton>
            <AnimeButton size="sm" variant="secondary">
              Export ink
            </AnimeButton>
            <AnimePopover.Close asChild>
              <AnimeButton size="sm" variant="ghost">
                Cancel
              </AnimeButton>
            </AnimePopover.Close>
          </div>
        </AnimePopover.Content>
      </AnimePopover>
      <span className="text-xs text-ink-soft">
        Focus returns to the trigger when it closes.
      </span>
    </div>
  )
}
