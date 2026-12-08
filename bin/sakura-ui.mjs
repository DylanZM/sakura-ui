#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { access, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { basename, dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const registryPath = join(packageRoot, 'registry.json')

const help = `Sakura UI CLI

Usage:
  npx @dylanzm/sakura-ui init [--dir <path>] [--force] [--no-install]
  npx @dylanzm/sakura-ui add <component...> [--dir <path>] [--force] [--no-install]
  npx @dylanzm/sakura-ui list
  npx @dylanzm/sakura-ui --help

Commands:
  init               Prepare the project once: config, shared helpers, providers,
                     styles, base dependencies and CSS wiring
  add                Copy components and install the packages they need
  list               Show available components

Options:
  -d, --dir <path>   Where to copy the source (overrides components.json)
  -f, --force        Overwrite existing files
  --no-install       Skip installing npm dependencies

Examples:
  npx @dylanzm/sakura-ui init
  npx @dylanzm/sakura-ui add button
  npx @dylanzm/sakura-ui add button toggle checkbox --dir src/components
`

const exists = async (path) => {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

const toPosix = (path) => path.split(sep).join('/')

const relativeImport = (from, to) => {
  const path = toPosix(relative(from, to))
  return path.startsWith('.') ? path : `./${path}`
}

const parseArgs = (args) => {
  const options = { dir: null, force: false, install: true, help: false }
  const rest = []

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]
    if (arg === '--dir' || arg === '-d') {
      options.dir = args[index + 1] ?? options.dir
      index += 1
    } else if (arg === '--force' || arg === '-f') {
      options.force = true
    } else if (arg === '--no-install') {
      options.install = false
    } else if (arg === '--help' || arg === '-h') {
      options.help = true
    } else {
      rest.push(arg)
    }
  }

  return { options, rest }
}

const loadRegistry = async () => {
  const raw = await readFile(registryPath, 'utf8')
  return JSON.parse(raw)
}

const resolveItems = (registry, ids) => {
  const byName = new Map(registry.items.map((item) => [item.name, item]))
  const unknown = ids.filter((id) => !byName.has(id))

  if (unknown.length > 0) {
    return { unknown, items: [] }
  }

  const resolved = []
  const seen = new Set()

  const visit = (name) => {
    if (seen.has(name)) return
    seen.add(name)
    const item = byName.get(name)
    if (!item) return
    for (const dependency of item.registryDependencies ?? []) visit(dependency)
    resolved.push(item)
  }

  for (const id of ids) visit(id)
  return { unknown: [], items: resolved }
}

const layoutFor = (config) =>
  !config || config.sakura?.layout === 'components' ? 'components' : 'legacy'

const componentsRoot = (target, layout) =>
  layout === 'components' ? dirname(target) : join(target, 'components')

const fileDestination = (item, file, target, layout) => {
  if (item.type === 'registry:lib') {
    const libRoot = join(packageRoot, 'src/lib')
    return join(target, 'lib', relative(libRoot, join(packageRoot, file.path)))
  }

  if (file.type === 'registry:file') {
    return join(target, file.target)
  }

  return join(componentsRoot(target, layout), item.name, basename(file.path))
}

const rewriteImports = async (directory, target, layout) => {
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const full = join(directory, entry.name)

    if (entry.isDirectory()) {
      await rewriteImports(full, target, layout)
      continue
    }

    if (!/\.(ts|tsx)$/.test(entry.name)) continue

    const libPath = toPosix(relative(dirname(full), join(target, 'lib')))
    const componentsPath = toPosix(relative(dirname(full), componentsRoot(target, layout)))
    const source = await readFile(full, 'utf8')
    const next = source
      .replaceAll("'@/lib/", `'${libPath}/`)
      .replaceAll('"@/lib/', `"${libPath}/`)
      .replaceAll("'@/components/", `'${componentsPath}/`)
      .replaceAll('"@/components/', `"${componentsPath}/`)

    if (next !== source) await writeFile(full, next)
  }
}

const copyFile = async (source, destination, force) => {
  if (!force && (await exists(destination))) return false
  await mkdir(dirname(destination), { recursive: true })
  await rm(destination, { force: true })
  const content = await readFile(source)
  await writeFile(destination, content)
  return true
}

const lockfiles = [
  ['pnpm-lock.yaml', 'pnpm'],
  ['yarn.lock', 'yarn'],
  ['bun.lockb', 'bun'],
  ['bun.lock', 'bun'],
  ['package-lock.json', 'npm'],
  ['npm-shrinkwrap.json', 'npm'],
]

const detectPackageManager = async (cwd) => {
  const agent = process.env.npm_config_user_agent ?? ''
  for (const [lockfile, manager] of lockfiles) {
    if (await exists(join(cwd, lockfile))) return manager
  }
  if (agent.startsWith('pnpm')) return 'pnpm'
  if (agent.startsWith('yarn')) return 'yarn'
  if (agent.startsWith('bun')) return 'bun'
  return 'npm'
}

const dependencyName = (spec) => {
  const index = spec.lastIndexOf('@')
  return index > 0 ? spec.slice(0, index) : spec
}

const readProjectManifest = async (cwd) => {
  try {
    return JSON.parse(await readFile(join(cwd, 'package.json'), 'utf8'))
  } catch {
    return null
  }
}

const hasDependency = async (cwd, manifest, name) => {
  const declared = { ...manifest?.dependencies, ...manifest?.devDependencies }
  if (declared[name]) return true
  return exists(join(cwd, 'node_modules', name, 'package.json'))
}

const installCommand = (manager, dependencies) =>
  manager === 'npm' ? ['npm', 'install', ...dependencies] : [manager, 'add', ...dependencies]

const installDependencies = async (cwd, dependencies, { install }) => {
  if (dependencies.length === 0) return { installed: [], skipped: [], missing: [], manager: null }

  const manager = await detectPackageManager(cwd)
  const manifest = await readProjectManifest(cwd)
  const missing = []

  for (const dependency of dependencies) {
    if (await hasDependency(cwd, manifest, dependencyName(dependency))) continue
    missing.push(dependency)
  }

  const skipped = dependencies.filter((dependency) => !missing.includes(dependency))

  if (!install) {
    return { installed: [], skipped, missing, manager }
  }

  if (missing.length === 0) {
    return { installed: [], skipped, missing, manager }
  }

  const [command, ...args] = installCommand(manager, missing)
  const printable = `${command} ${args.join(' ')}`
  console.log(`Installing with ${manager}: ${printable}`)

  const code = await new Promise((resolvePromise) => {
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
    child.on('error', () => resolvePromise(1))
    child.on('close', (exitCode) => resolvePromise(exitCode ?? 1))
  })

  if (code !== 0) {
    console.warn('')
    console.warn(`Could not install dependencies. Run this yourself:`)
    console.warn(`  ${printable}`)
    return { installed: [], skipped, missing, manager, failed: printable }
  }

  return { installed: missing, skipped, missing: [], manager }
}

const stripJsonComments = (text) => {
  let output = ''
  let inString = false
  let escaped = false
  let inLineComment = false
  let inBlockComment = false

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]
    const next = text[index + 1]

    if (inLineComment) {
      if (char === '\n') {
        inLineComment = false
        output += char
      }
      continue
    }

    if (inBlockComment) {
      if (char === '*' && next === '/') {
        inBlockComment = false
        index += 1
      }
      continue
    }

    if (inString) {
      output += char
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (char === '"') {
      inString = true
      output += char
    } else if (char === '/' && next === '/') {
      inLineComment = true
      index += 1
    } else if (char === '/' && next === '*') {
      inBlockComment = true
      index += 1
    } else {
      output += char
    }
  }

  return output
}

const parseJsonc = (text) =>
  JSON.parse(stripJsonComments(text).replace(/,\s*([}\]])/g, '$1'))

const readJsonc = async (path) => {
  try {
    return parseJsonc(await readFile(path, 'utf8'))
  } catch {
    return null
  }
}

const detectAliasMap = async (cwd) => {
  for (const name of ['tsconfig.json', 'jsconfig.json']) {
    const file = join(cwd, name)
    if (!(await exists(file))) continue

    const config = await readJsonc(file)
    const compilerOptions = config?.compilerOptions ?? {}
    const baseUrl = compilerOptions.baseUrl ?? './'

    for (const [pattern, targets] of Object.entries(compilerOptions.paths ?? {})) {
      if (!pattern.endsWith('/*') || !Array.isArray(targets)) continue
      const target = targets.find(Boolean)
      if (!target) continue

      const prefix = pattern.slice(0, -2)
      const base = toPosix(join(baseUrl, target.replace(/^\.\//, '').replace(/\/\*$/, ''))).replace(/\/$/, '')
      return { prefix, base: base === '.' ? '' : base }
    }
  }

  return null
}

const toAliasPath = (directory, aliasMap) => {
  if (!aliasMap) return null
  const path = toPosix(directory).replace(/\/$/, '')
  if (path === aliasMap.base) return aliasMap.prefix
  if (path.startsWith(`${aliasMap.base}/`)) return `${aliasMap.prefix}/${path.slice(aliasMap.base.length + 1)}`
  return null
}

const resolveAliasPath = (alias, aliasMap) => {
  if (aliasMap && (alias === aliasMap.prefix || alias.startsWith(`${aliasMap.prefix}/`))) {
    const rest = alias.slice(aliasMap.prefix.length + 1)
    return toPosix(join(aliasMap.base, rest))
  }
  if (alias.startsWith('@/')) return `src/${alias.slice(2)}`
  return null
}

const readComponentsConfig = async (cwd) => readJsonc(join(cwd, 'components.json'))

const resolveTargetDir = async (cwd, config, dirFlag) => {
  if (dirFlag) return dirFlag

  const alias = config?.aliases?.ui
  if (alias) {
    const aliasMap = await detectAliasMap(cwd)
    const resolved = resolveAliasPath(alias, aliasMap)
    if (resolved) return resolved
  }

  return layoutFor(config) === 'legacy' ? 'src/sakura-ui' : 'src/components/sakura-ui'
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const declarationsFrom = (variables) =>
  Object.entries(variables ?? {}).map(([key, value]) => `  --${key.replace(/^--/, '')}: ${value};`)

const upsertBlock = (source, selector, declarations) => {
  if (declarations.length === 0) return source

  const pattern = new RegExp(`(^|\\n)${escapeRegExp(selector)}\\s*\\{`)
  const match = pattern.exec(source)

  if (!match) {
    return `${source.trimEnd()}\n\n${selector} {\n${declarations.join('\n')}\n}\n`
  }

  const open = source.indexOf('{', match.index + match[1].length)
  const close = source.indexOf('}', open)
  const block = source.slice(open + 1, close)
  const missing = declarations.filter((line) => {
    const name = line.trim().split(':')[0]
    return !new RegExp(`${escapeRegExp(name)}\\s*:`).test(block)
  })

  if (missing.length === 0) return source

  const padded = block.replace(/\s*$/, '')
  const insertion = `${padded}${padded.trim() ? '\n' : ''}${missing.join('\n')}\n`
  return source.slice(0, open + 1) + insertion + source.slice(close)
}

const applyCssVars = async (cssFile, items) => {
  const theme = {}
  const light = {}
  const dark = {}

  for (const item of items) {
    Object.assign(theme, item.cssVars?.theme)
    Object.assign(light, item.cssVars?.light)
    Object.assign(dark, item.cssVars?.dark)
  }

  const rootDeclarations = [...declarationsFrom(theme), ...declarationsFrom(light)]
  const darkDeclarations = declarationsFrom(dark)
  if (rootDeclarations.length === 0 && darkDeclarations.length === 0) return false

  const source = await readFile(cssFile, 'utf8')
  let next = upsertBlock(source, ':root', rootDeclarations)
  next = upsertBlock(next, "[data-theme='ink']", darkDeclarations)

  if (next === source) return false
  await writeFile(cssFile, next)
  return true
}

const ignoredCssDirs = new Set([
  'node_modules',
  '.git',
  '.next',
  '.nuxt',
  '.svelte-kit',
  'dist',
  'build',
  'out',
  'coverage',
  '.turbo',
  '.output',
])

const findTailwindCss = async (cwd) => {
  const isTailwindEntry = (source) =>
    /@import\s+['"]tailwindcss['"]/.test(source) || /@tailwind\s+(base|components|utilities)/.test(source)

  const walk = async (directory, depth) => {
    if (depth > 4) return null

    let entries
    try {
      entries = await readdir(directory, { withFileTypes: true })
    } catch {
      return null
    }

    for (const entry of entries) {
      const full = join(directory, entry.name)
      if (entry.isDirectory()) {
        if (ignoredCssDirs.has(entry.name) || entry.name.startsWith('.')) continue
        const found = await walk(full, depth + 1)
        if (found) return found
      } else if (entry.name.endsWith('.css')) {
        const source = await readFile(full, 'utf8').catch(() => '')
        if (isTailwindEntry(source)) return full
      }
    }

    return null
  }

  const preferred = [
    'src/index.css',
    'src/app/globals.css',
    'app/globals.css',
    'src/styles/globals.css',
    'src/globals.css',
    'styles/globals.css',
  ]

  for (const candidate of preferred) {
    const full = join(cwd, candidate)
    if (await exists(full)) {
      const source = await readFile(full, 'utf8')
      if (isTailwindEntry(source)) return full
    }
  }

  return walk(cwd, 0)
}

const insertCssAdditions = (source, additions) => {
  const newline = source.includes('\r\n') ? '\r\n' : '\n'
  const lines = source.split(/\r?\n/)
  const importLine = /^\s*@import\b[^;]*;\s*$/
  const legacyTailwind = /^\s*@tailwind\s+(?:base|components|utilities)\b[^;]*;\s*$/
  let insertAt = -1

  for (let index = 0; index < lines.length; index += 1) {
    if (importLine.test(lines[index])) insertAt = index
  }

  if (insertAt === -1) {
    for (let index = 0; index < lines.length; index += 1) {
      if (legacyTailwind.test(lines[index])) insertAt = index
    }
  }

  const block = additions.join(newline)

  if (insertAt === -1) return `${block}${newline}${newline}${source}`

  return [...lines.slice(0, insertAt + 1), block, ...lines.slice(insertAt + 1)].join(newline)
}

const wireStyles = async (cwd, target, configuredCss, layout) => {
  let cssFile = null

  if (configuredCss) {
    const candidate = join(cwd, configuredCss)
    if (await exists(candidate)) cssFile = candidate
  }

  if (!cssFile) cssFile = await findTailwindCss(cwd)
  if (!cssFile) return null

  const source = await readFile(cssFile, 'utf8')
  const cssDir = dirname(cssFile)
  const importPath = relativeImport(cssDir, join(target, 'index.css'))
  const sourceRoot = layout === 'components' ? dirname(target) : target
  const sourcePath = relativeImport(cssDir, sourceRoot)

  const additions = []
  if (!source.includes(importPath)) additions.push(`@import '${importPath}';`)
  if (!source.includes(`@source '${sourcePath}'`) && !source.includes(`@source "${sourcePath}"`)) {
    additions.push(`@source '${sourcePath}';`)
  }

  if (additions.length === 0) return { cssFile, changed: false }

  const next = insertCssAdditions(source, additions)
  await writeFile(cssFile, next)
  return { cssFile, changed: true }
}

const unique = (list) => [...new Set(list)]

const resolveTarget = async (cwd, config, options) => {
  const layout = layoutFor(config)
  let target = resolve(cwd, await resolveTargetDir(cwd, config, options.dir))

  if (layout === 'components' && options.dir && basename(target) !== 'sakura-ui') {
    target = join(target, 'sakura-ui')
  }

  return { layout, target }
}

const copyItems = async (items, target, layout, force) => {
  const copied = []
  const skipped = []

  for (const item of items) {
    let copiedAny = false

    for (const file of item.files) {
      const source = join(packageRoot, file.path)
      const destination = fileDestination(item, file, target, layout)
      const written = await copyFile(source, destination, force)

      if (!written) continue

      copiedAny = true
      await rewriteImports(dirname(destination), target, layout)
    }

    if (copiedAny) copied.push(item.name)
    else skipped.push(item.name)
  }

  return { copied, skipped }
}

const ensureIndexCss = async (target) => {
  const indexCss = join(target, 'index.css')
  if (await exists(indexCss)) return false

  await writeFile(indexCss, "@import './styles/tokens.css';\n@import './styles/base.css';\n")
  return true
}

const printStyleWiring = async (cwd, target, config, layout, items) => {
  const styled = await wireStyles(cwd, target, config?.tailwind?.css, layout)

  if (!styled) {
    const exampleCssDir = dirname(join(cwd, 'src/index.css'))
    const sourceRoot = layout === 'components' ? dirname(target) : target
    const importPath = toPosix(relativeImport(exampleCssDir, join(target, 'index.css')))
    const sourcePath = toPosix(relativeImport(exampleCssDir, sourceRoot))

    console.log('')
    console.log('Could not find a Tailwind CSS entry.')
    console.log('Install Tailwind and add this to your CSS entry, e.g. src/index.css:')
    console.log("  @import 'tailwindcss';")
    console.log(`  @import '${importPath}';`)
    console.log(`  @source '${sourcePath}';`)
    return
  }

  if (styled.changed) console.log(`Wired styles into ${relative(cwd, styled.cssFile)}`)

  const cssVarsApplied = await applyCssVars(styled.cssFile, items)
  if (cssVarsApplied) console.log(`Injected theme variables into ${relative(cwd, styled.cssFile)}`)
}

const printDependencies = (result, options) => {
  if (result.installed.length > 0) console.log(`Installed: ${result.installed.join(', ')}`)
  if (result.skipped.length > 0) console.log(`Already available: ${result.skipped.join(', ')}`)
  if (!options.install && result.missing.length > 0) {
    const manager = result.manager ?? 'npm'
    const verb = manager === 'npm' ? 'install' : 'add'
    console.log(`Install manually: ${manager} ${verb} ${result.missing.join(' ')}`)
  }
}

const add = async (registry, ids, options) => {
  const cwd = process.cwd()
  const config = await readComponentsConfig(cwd)

  if (!config) {
    console.error('No components.json found. Run `npx @dylanzm/sakura-ui init` first.')
    process.exitCode = 1
    return
  }

  const { unknown, items } = resolveItems(registry, ids)

  if (unknown.length > 0) {
    console.error(`Unknown component${unknown.length > 1 ? 's' : ''}: ${unknown.join(', ')}`)
    console.error(
      `Available: ${registry.items
        .filter((item) => item.type === 'registry:ui')
        .map((item) => item.name)
        .join(', ')}`,
    )
    process.exitCode = 1
    return
  }

  const { layout, target } = await resolveTarget(cwd, config, options)
  const shared = items.filter((item) => item.type === 'registry:lib')
  const components = items.filter((item) => item.type === 'registry:ui')

  await copyItems(shared, target, layout, options.force)
  await ensureIndexCss(target)

  const { copied, skipped } = await copyItems(components, target, layout, options.force)

  const dependencies = unique(components.flatMap((item) => item.dependencies ?? [])).sort()
  const result = await installDependencies(cwd, dependencies, { install: options.install })

  console.log(`Prepared ${relative(cwd, target)}.`)

  if (copied.length > 0) console.log(`Added ${unique(copied).join(', ')}`)
  if (skipped.length > 0) {
    console.warn(
      `Skipped ${unique(skipped).join(', ')} (already present, use --force to overwrite)`,
    )
  }

  printDependencies(result, options)
  await printStyleWiring(cwd, target, config, layout, components)
}

const init = async (options) => {
  const cwd = process.cwd()
  const configPath = join(cwd, 'components.json')
  const existing = await readComponentsConfig(cwd)
  let config = existing

  if (existing && !options.force) {
    console.log('components.json already exists, keeping it (use --force to regenerate).')
  } else {
    const aliasMap = await detectAliasMap(cwd)
    const cssFile = await findTailwindCss(cwd)
    const cssRel = cssFile ? toPosix(relative(cwd, cssFile)) : ''

    const componentsDir = toPosix(aliasMap ? join(aliasMap.base, 'components') : 'src/components')
    const sharedDir = toPosix(join(componentsDir, 'sakura-ui'))
    const componentsAlias =
      toAliasPath(componentsDir, aliasMap) ?? `@/${componentsDir.replace(/^src\//, '')}`
    const uiAlias = toAliasPath(sharedDir, aliasMap) ?? `@/${sharedDir.replace(/^src\//, '')}`

    config = {
      $schema: 'https://ui.shadcn.com/schema.json',
      style: 'sakura',
      rsc: false,
      tsx: true,
      tailwind: {
        config: '',
        css: cssRel,
        baseColor: 'neutral',
        cssVariables: true,
      },
      aliases: {
        components: componentsAlias,
        ui: uiAlias,
        lib: `${uiAlias}/lib`,
        utils: `${uiAlias}/lib/cn`,
      },
      sakura: {
        layout: 'components',
      },
    }

    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`)

    console.log(`Created ${relative(cwd, configPath)}`)
    console.log(`  components: ${componentsAlias}`)
    console.log(`  shared code: ${uiAlias}`)
    console.log(
      `  tailwind css: ${cssRel || 'not found (install Tailwind and configure your CSS entry)'}`,
    )
    console.log('')
  }

  const registry = await loadRegistry()
  const { layout, target } = await resolveTarget(cwd, config, options)
  const shared = registry.items.filter((item) => item.type === 'registry:lib')

  const { copied, skipped } = await copyItems(shared, target, layout, options.force)
  await ensureIndexCss(target)

  const dependencies = unique(shared.flatMap((item) => item.dependencies ?? [])).sort()
  const result = await installDependencies(cwd, dependencies, { install: options.install })

  console.log(`Prepared ${relative(cwd, target)} (shared helpers, styles and providers).`)

  if (skipped.length > 0 && copied.length === 0) {
    console.log('Shared helpers already present (use --force to rewrite them).')
  }

  printDependencies(result, options)
  await printStyleWiring(cwd, target, config, layout, shared)

  console.log('')
  console.log('Next: npx @dylanzm/sakura-ui add button')
}

const list = (registry) => {
  console.log('Sakura UI components')
  for (const item of registry.items) {
    if (item.type !== 'registry:ui') continue
    console.log(`  ${item.name.padEnd(12)} ${item.description ?? ''}`)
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
  list(await loadRegistry())
} else if (command === 'init') {
  await init(options)
} else if (command === 'add') {
  if (ids.length === 0) {
    console.error('Pick at least one component. Run `npx @dylanzm/sakura-ui list` to see them.')
    process.exitCode = 1
  } else {
    await add(await loadRegistry(), ids, options)
  }
} else {
  console.error(`Unknown command: ${command}`)
  console.log(help)
  process.exitCode = 1
}
