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
          title="Discard changes?"
          description="Unsaved edits will be lost when you close this dialog."
          size="sm"
        >
          <AnimeCheckbox
            label="Notify the team"
            description="Send a quick note before closing."
            checked={notify}
            onCheckedChange={setNotify}
          />
          <div className="mt-5 flex justify-end gap-2">
            <AnimeDialog.Close asChild>
              <AnimeButton variant="secondary" size="sm">
                Keep editing
              </AnimeButton>
            </AnimeDialog.Close>
            <AnimeDialog.Close asChild>
              <AnimeButton variant="danger" size="sm">
                Discard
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
          title="Project notes"
          description="Keep the page in view while you edit."
        >
          <div className="grid gap-3">
            {[
              ['Summary', 'Review the open issues and finish the onboarding checklist.'],
              ['Owner', 'Shared by design and engineering.'],
              ['Due date', 'Friday, end of day.'],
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
  const [plan, setPlan] = useState('team')

  return (
    <div className="grid max-w-sm gap-4">
      <label className="grid gap-1.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
          Plan tier
        </span>
        <AnimeSelect value={plan} onValueChange={setPlan}>
          <AnimeSelect.Trigger placeholder="Choose a plan" />
          <AnimeSelect.Content>
            <AnimeSelect.Group>
              <AnimeSelect.Label>Plans</AnimeSelect.Label>
              <AnimeSelect.Item value="starter">Starter · personal projects</AnimeSelect.Item>
              <AnimeSelect.Item value="team">Team · shared workspaces</AnimeSelect.Item>
              <AnimeSelect.Item value="business">Business · advanced controls</AnimeSelect.Item>
            </AnimeSelect.Group>
            <AnimeSelect.Separator />
            <AnimeSelect.Item value="enterprise">Enterprise · custom terms</AnimeSelect.Item>
          </AnimeSelect.Content>
        </AnimeSelect>
      </label>
      <p className="text-xs text-ink-soft">
        Selected: <span className="font-bold text-ink">{plan}</span>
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
      label="Release cadence"
      description="How often should updates ship?"
      className="max-w-md"
    >
      <AnimeRadioGroup.Item value="quiet">
        <span className="block font-bold">Weekly</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          Small, predictable releases every Friday.
        </span>
      </AnimeRadioGroup.Item>
      <AnimeRadioGroup.Item value="balanced">
        <span className="block font-bold">Every two weeks</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          More scope per release with a short review window.
        </span>
      </AnimeRadioGroup.Item>
      <AnimeRadioGroup.Item value="loud">
        <span className="block font-bold">Continuous</span>
        <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
          Ship each change as soon as it passes review.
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
          A short label with extra context. Works with keyboard and touch.
        </AnimeTooltip.Content>
      </AnimeTooltip>
      <AnimeTooltip delayDuration={0}>
        <AnimeTooltip.Trigger asChild>
          <AnimeButton variant="ghost" size="sm">
            Instant hint
          </AnimeButton>
        </AnimeTooltip.Trigger>
        <AnimeTooltip.Content side="right">
          Opens immediately, with no delay.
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
            <AnimeButton size="sm">Duplicate item</AnimeButton>
            <AnimeButton size="sm" variant="secondary">
              Download backup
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
