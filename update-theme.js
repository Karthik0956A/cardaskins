import { readFileSync, writeFileSync } from 'fs'
import { glob } from 'glob'

const files = glob.sync('frontend/src/**/*.{jsx,js}')

const replacements = [
  // Text colors
  { from: /text-cardano-lightblue/g, to: 'text-gold' },
  { from: /text-cardano-blue/g, to: 'text-gold' },
  { from: /text-steam-text\/70/g, to: 'text-grey-light font-semibold' },
  { from: /text-steam-text\/50/g, to: 'text-grey-light' },
  { from: /text-steam-text\/80/g, to: 'text-grey-light' },
  { from: /text-steam-text/g, to: 'text-gold font-bold' },
  // Backgrounds
  { from: /bg-steam-dark/g, to: 'bg-grey-tint' },
  { from: /bg-steam-darker/g, to: 'bg-dark-card' },
  { from: /bg-cardano-/g, to: 'bg-' },
  // Borders
  { from: /border-steam-border/g, to: 'border-grey-dark' },
]

files.forEach(file => {
  try {
    let content = readFileSync(file, 'utf8')
    let modified = false
    
    replacements.forEach(({ from, to }) => {
      if (from.test(content)) {
        content = content.replace(from, to)
        modified = true
      }
    })
    
    if (modified) {
      writeFileSync(file, content, 'utf8')
      console.log(`Updated: ${file}`)
    }
  } catch (err) {
    console.error(`Error processing ${file}:`, err.message)
  }
})

console.log('Theme update complete!')


