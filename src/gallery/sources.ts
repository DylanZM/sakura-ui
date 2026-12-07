const sourceLoaders = import.meta.glob<string>(
  ['../components/**/*.{ts,tsx}', '../lib/icons.tsx'],
  {
    query: '?raw',
    import: 'default',
  },
)

const pending = new Map<string, Promise<string>>()
const resolved = new Map<string, string>()

const keyFor = (files: string[]) => files.join('|')

async function readSource(files: string[]) {
  const blocks = await Promise.all(
    files.map(async (file) => {
      const load = sourceLoaders[file]
      if (!load) return `// Source not found: ${file}`
      return await load()
    }),
  )

  const code = blocks.join('\n\n')
  resolved.set(keyFor(files), code)
  return code
}

export function getCachedSource(files: string[]) {
  return resolved.get(keyFor(files))
}

export function loadSource(files: string[]) {
  const key = keyFor(files)
  let request = pending.get(key)

  if (!request) {
    request = readSource(files)
    pending.set(key, request)
  }

  return request
}
