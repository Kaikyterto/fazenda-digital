import process from 'node:process'

// Temporário para o Preview da demonstração; remover antes do uso contínuo.
const demoStreamUrl = 'https://lanka-podcasts-warehouse-auckland.trycloudflare.com/stream.mjpg'
const streamUrl = process.env.CV_STREAM_URL?.trim() || demoStreamUrl

const rewrites = []

if (streamUrl) {
  const parsedStreamUrl = new URL(streamUrl)
  if (parsedStreamUrl.protocol !== 'https:') {
    throw new Error('CV_STREAM_URL must use HTTPS on Vercel deployments')
  }

  rewrites.push({
    source: '/api/camera-stream',
    destination: parsedStreamUrl.toString(),
  })
}

rewrites.push({
  source: '/(.*)',
  destination: '/index.html',
})

export const config = { rewrites }
