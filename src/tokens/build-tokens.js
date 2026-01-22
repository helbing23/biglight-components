#!/usr/bin/env node

/**
 * Token Build Script
 * Transforms Figma tokens JSON into CSS custom properties for each brand
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const tokensPath = path.join(__dirname, 'figma-tokens.json')
const outputDir = path.join(__dirname, 'build')

// Load tokens
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'))

// Token sources for each layer
const primitives = tokens['Primitives/Default']
const aliasA = tokens['Alias colours/BrandA']
const aliasB = tokens['Alias colours/BrandB']
const mappedA = tokens['Mapped/BrandA']
const mappedB = tokens['Mapped/BrandB']
const responsive = tokens['Responsive/Desktop']

/**
 * Resolve a token reference like "{Colour.Brand.BrandA.Orange.Default}"
 * to its actual value by traversing the token hierarchy
 */
function resolveReference(ref, context, visited = new Set()) {
  if (!ref || typeof ref !== 'string') return ref
  if (!ref.startsWith('{') || !ref.endsWith('}')) return ref

  const refPath = ref.slice(1, -1)

  // Prevent infinite loops
  if (visited.has(refPath)) {
    console.warn(`Circular reference detected: ${refPath}`)
    return ref
  }
  visited.add(refPath)

  const pathParts = refPath.split('.')

  // Try to resolve from various sources based on the path
  let value = null

  // Try primitives first (Colour, Font, Scale)
  if (['Colour', 'Font', 'Scale'].includes(pathParts[0])) {
    value = getNestedValue(primitives, pathParts)
  }

  // Try alias colors
  if (!value && context.alias) {
    value = getNestedValue(context.alias, pathParts)
  }

  // Try mapped tokens
  if (!value && context.mapped) {
    value = getNestedValue(context.mapped, pathParts)
  }

  // If we found a value object, extract the actual value
  if (value && typeof value === 'object' && 'value' in value) {
    const resolvedValue = resolveReference(value.value, context, visited)
    return resolvedValue
  }

  if (value !== null && value !== undefined) {
    return value
  }

  console.warn(`Could not resolve reference: ${ref}`)
  return ref
}

/**
 * Get a nested value from an object using a path array
 */
function getNestedValue(obj, pathParts) {
  let current = obj
  for (const part of pathParts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part]
    } else {
      return null
    }
  }
  return current
}

/**
 * Convert a token name to a CSS custom property name
 */
function toKebabCase(str) {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w-]/g, '')
    .toLowerCase()
}

/**
 * Flatten nested tokens into CSS custom properties
 */
function flattenTokens(obj, prefix = '', context) {
  const result = {}

  for (const [key, value] of Object.entries(obj)) {
    // Skip metadata keys
    if (key.startsWith('↘︎') || key === '$themes' || key === '$metadata') continue

    const propName = prefix ? `${prefix}-${toKebabCase(key)}` : toKebabCase(key)

    if (value && typeof value === 'object' && 'value' in value) {
      // This is a token with a value
      let resolvedValue = resolveReference(value.value, context)

      // Format the value based on type
      if (value.type === 'color') {
        result[`--${propName}`] = resolvedValue
      } else if (value.type === 'number') {
        // Add px unit for numeric values that are measurements
        if (typeof resolvedValue === 'number') {
          result[`--${propName}`] = `${resolvedValue}px`
        } else {
          result[`--${propName}`] = resolvedValue
        }
      } else if (value.type === 'text') {
        // Wrap font family names in quotes if they contain spaces
        if (typeof resolvedValue === 'string' && resolvedValue.includes(' ')) {
          result[`--${propName}`] = `"${resolvedValue}"`
        } else {
          result[`--${propName}`] = resolvedValue
        }
      } else {
        result[`--${propName}`] = resolvedValue
      }
    } else if (value && typeof value === 'object') {
      // Nested object, recurse
      Object.assign(result, flattenTokens(value, propName, context))
    }
  }

  return result
}

/**
 * Generate CSS file content from tokens
 */
function generateCSS(cssVars, selector) {
  const lines = Object.entries(cssVars)
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .sort()

  return `${selector} {\n${lines.join('\n')}\n}\n`
}

/**
 * Build tokens for a specific brand
 */
function buildBrandTokens(brand) {
  const alias = brand === 'brand-a' ? aliasA : aliasB
  const mapped = brand === 'brand-a' ? mappedA : mappedB

  const context = { alias, mapped }

  // Flatten mapped tokens (these are the semantic tokens used in components)
  const mappedVars = flattenTokens(mapped, '', context)

  // Add responsive tokens (shared across brands)
  const responsiveVars = flattenTokens(responsive, '', context)

  // Combine all variables
  const allVars = { ...mappedVars, ...responsiveVars }

  // Add font fallbacks
  if (brand === 'brand-a') {
    allVars['--font-heading'] = 'Inter, system-ui, sans-serif'
    allVars['--font-body'] = 'Inter, system-ui, sans-serif'
  } else {
    // Brand B uses Mencken for headings (commercial font), so use Georgia fallback
    allVars['--font-heading'] = 'Georgia, "Times New Roman", serif'
    allVars['--font-body'] = '"Open Sans", system-ui, sans-serif'
  }

  return allVars
}

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// Build and write Brand A tokens
const brandAVars = buildBrandTokens('brand-a')
const brandACSS = generateCSS(brandAVars, '[data-theme="brand-a"]')
fs.writeFileSync(path.join(outputDir, 'brand-a.css'), brandACSS)
console.log(`Generated brand-a.css with ${Object.keys(brandAVars).length} tokens`)

// Build and write Brand B tokens
const brandBVars = buildBrandTokens('brand-b')
const brandBCSS = generateCSS(brandBVars, '[data-theme="brand-b"]')
fs.writeFileSync(path.join(outputDir, 'brand-b.css'), brandBCSS)
console.log(`Generated brand-b.css with ${Object.keys(brandBVars).length} tokens`)

// Generate a combined file with Brand A as default
const defaultCSS = generateCSS(brandAVars, ':root')
const combinedCSS = `/* Auto-generated by build-tokens.js - DO NOT EDIT */\n\n/* Default theme (Brand A) */\n${defaultCSS}\n/* Brand A theme */\n${brandACSS}\n/* Brand B theme */\n${brandBCSS}`
fs.writeFileSync(path.join(outputDir, 'tokens.css'), combinedCSS)
console.log('Generated combined tokens.css')

console.log('\nToken build complete!')
