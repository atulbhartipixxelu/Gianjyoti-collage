import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const storageRoot = path.resolve(rootDir, '../backend/public/storage')

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
}

function serveLaravelStorage() {
  return {
    name: 'serve-laravel-storage',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/storage/')) {
          next()
          return
        }

        const rel = decodeURIComponent(req.url.slice('/storage/'.length).split('?')[0])
        const file = path.resolve(storageRoot, rel)
        if (!file.startsWith(storageRoot + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
          res.statusCode = 404
          res.end('Not found')
          return
        }

        res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'application/octet-stream')
        res.setHeader('Cache-Control', 'no-cache')
        fs.createReadStream(file).pipe(res)
      })
    },
  }
}

const PUBLIC_PREFIXES = [
  '/fonts/',
  '/banner/',
  '/logo-',
  '/logo.png',
  '/gallery/',
  '/programmes',
  '/placeholders/',
  '/concrete.jpg',
  '/ticker-star.png',
  '/icons.svg',
  '/storage/',
]

function rewriteQuoted(code, base) {
  let next = code
  for (const prefix of PUBLIC_PREFIXES) {
    next = next.split(`"${prefix}`).join(`"${base}${prefix}`)
    next = next.split(`'${prefix}`).join(`'${base}${prefix}`)
    next = next.split(`\`${prefix}`).join(`\`${base}${prefix}`)
  }
  return next.split(`${base}${base}`).join(base)
}

function stagingAssetPrefix() {
  return {
    name: 'staging-asset-prefix',
    apply: 'build',
    transformIndexHtml(html) {
      const base = (process.env.VITE_BASE || '/').replace(/\/$/, '')
      return base ? rewriteQuoted(html, base) : html
    },
    generateBundle(_, bundle) {
      const base = (process.env.VITE_BASE || '/').replace(/\/$/, '')
      if (!base) return
      for (const item of Object.values(bundle)) {
        if (item.type === 'chunk' && typeof item.code === 'string') item.code = rewriteQuoted(item.code, base)
        if (item.type === 'asset' && typeof item.source === 'string') item.source = rewriteQuoted(item.source, base)
      }
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), serveLaravelStorage(), stagingAssetPrefix()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
    fs: {
      allow: [rootDir, path.resolve(rootDir, '../backend/public')],
    },
  },
})
