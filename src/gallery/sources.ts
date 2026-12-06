const sourceLoaders = import.meta.glob<string>('../components/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
})

export async function loadSource(files: string[]) {
  const blocks = await Promise.all(
    files.map(async (file) => {
      const load = sourceLoaders[file]
      if (!load) return `// Source not found: ${file}`
      const code = await load()
      return `// ${file.replace('../', 'src/')}\n${code}`
    }),
  )

  return blocks.join('\n\n')
}
