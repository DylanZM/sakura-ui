#!/usr/bin/env node
import { access, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourceRoot = join(packageRoot, 'src')

const registry = {
  accordion: 'Accordion',
  avatar: 'Avatar',
  button: 'Button',
  card: 'Card',
  toggle: 'Toggle',
  checkbox: 'Checkbox',
  input: 'Input',
  tabs: 'Tabs',
  toast: 'Toast',
  dialog: 'Dialog',
  sheet: 'Sheet',
  select: 'Select',
  'radio-group': 'RadioGroup',
  tooltip: 'Tooltip',
  popover: 'Popover',
  slider: 'Slider',
  progress: 'Progress',
  codeblock: 'CodeBlock',
}

const componentIds = Object.keys(registry)

const help = `Sakura UI CLI

Usage:
  npx @dylanzm/sakura-ui add <component...> [--dir src/sakura-ui] [--force]
  npx @dylanzm/sakura-ui list
  npx @dylanzm/sakura-ui --help

Components:
  ${componentIds.join(', ')}

Examples:
  npx @dylanzm/sakura-ui add button
  npx @dylanzm/sakura-ui add button toggle checkbox --dir src/components/sakura-ui
`

const exists = async (path) => {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

const parseArgs = (args) => {
  const options = { dir: 'src/sakura-ui', force: false, help: false }
  const rest = []

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]
    if (arg === '--dir' || arg === '-d') {
      options.dir = args[index + 1] ?? options.dir
      index += 1
    } else if (arg === '--force' || arg === '-f') {
      options.force = true
    } else if (arg === '--help' || arg === '-h') {
      options.help = true
    } else {
      rest.push(arg)
    }
  }

  return { options, rest }
}

const copyDir = async (source, destination, force) => {
  if (!force && (await exists(destination))) return false
  if (force) await rm(destination, { recursive: true, force: true })
  await mkdir(dirname(destination), { recursive: true })
  await cp(source, destination, { recursive: true })
  return true
}

const copyFile = async (source, destination, force) => {
  if (!force && (await exists(destination))) return false
  await mkdir(dirname(destination), { recursive: true })
  await cp(source, destination, { force: true })
  return true
}

const rewriteImports = async (directory, target) => {
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const full = join(directory, entry.name)

    if (entry.isDirectory()) {
      await rewriteImports(full, target)
      continue
    }

    if (!/\.(ts|tsx)$/.test(entry.name)) continue

    const libPath = relative(dirname(full), join(target, 'lib')).replaceAll('\\', '/')
    const componentsPath = relative(dirname(full), join(target, 'components')).replaceAll(
      '\\',
      '/',
    )
    const source = await readFile(full, 'utf8')
    const next = source
      .replaceAll("'@/lib/", `'${libPath}/`)
      .replaceAll('"@/lib/', `"${libPath}/`)
      .replaceAll("'@/components/", `'${componentsPath}/`)
      .replaceAll('"@/components/', `"${componentsPath}/`)

    if (next !== source) await writeFile(full, next)
  }
}

const add = async (ids, options) => {
  const unknown = ids.filter((id) => !registry[id])
  if (unknown.length > 0) {
    console.error(`Unknown component${unknown.length > 1 ? 's' : ''}: ${unknown.join(', ')}`)
    console.error(`Available: ${componentIds.join(', ')}`)
    process.exitCode = 1
    return
  }

  const target = resolve(process.cwd(), options.dir)
  const sharedLib = await copyDir(join(sourceRoot, 'lib'), join(target, 'lib'), options.force)
  const sharedTokens = await copyFile(
    join(sourceRoot, 'styles/tokens.css'),
    join(target, 'styles/tokens.css'),
    options.force,
  )
  const sharedBase = await copyFile(
    join(sourceRoot, 'styles/base.css'),
    join(target, 'styles/base.css'),
    options.force,
  )

  if (!(await exists(join(target, 'index.css')))) {
    await writeFile(
      join(target, 'index.css'),
      "@import './styles/tokens.css';\n@import './styles/base.css';\n",
    )
  }

  const added = []

  for (const id of ids) {
    const destination = join(target, 'components', id)
    const copied = await copyDir(
      join(sourceRoot, 'components', id),
      destination,
      options.force,
    )

    if (copied) {
      await rewriteImports(destination, target)
      added.push(id)
    } else {
      console.warn(`Skipped ${id}: ${relative(process.cwd(), destination)} already exists (use --force to overwrite).`)
    }
  }

  if (sharedLib || sharedTokens || sharedBase) {
    console.log(`Prepared shared helpers in ${relative(process.cwd(), target)}.`)
  }

  if (added.length === 0) return

  console.log(`Added ${added.join(', ')} to ${relative(process.cwd(), target)}.`)
  console.log('')
  console.log('Add this to your global CSS (path relative to your global CSS file):')
  console.log("  @import './sakura-ui/index.css';")
  console.log('')
  console.log('Install the runtime dependencies if you do not have them:')
  console.log('  npm install motion clsx tailwind-merge lucide lucide-react morphicons')
  console.log('')
  console.log('Composition components also use Radix primitives:')
  console.log(
    '  npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-radio-group @radix-ui/react-tooltip @radix-ui/react-popover',
  )
  console.log('')
  console.log('Tailwind is required: copied components use Tailwind utilities.')
  console.log('Make sure your Tailwind CSS scans the copied folder, for example:')
  console.log(`  @source '${options.dir}';`)
}

const list = () => {
  console.log('Sakura UI components')
  for (const [id, name] of Object.entries(registry)) {
    console.log(`  ${id.padEnd(10)} ${name}`)
  }
  console.log('')
  console.log('Add one with: npx @dylanzm/sakura-ui add button')
}

const { options, rest } = parseArgs(process.argv.slice(2))
const [command, ...ids] = rest

if (options.help || !command) {
  console.log(help)
  process.exitCode = command ? 0 : 1
} else if (command === 'list') {
  list()
} else if (command === 'add') {
  if (ids.length === 0) {
    console.error('Pick at least one component. Run `npx @dylanzm/sakura-ui list` to see them.')
    process.exitCode = 1
  } else {
    await add(ids, options)
  }
} else {
  console.error(`Unknown command: ${command}`)
  console.log(help)
  process.exitCode = 1
}
