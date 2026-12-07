import process from 'node:process'

const streamUrl = process.env.CV_STREAM_URL?.trim()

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
  rewrites.push({
    source: '/api/camera-status',
    destination: new URL('/status', parsedStreamUrl).toString(),
  })
}

rewrites.push({
  source: '/(.*)',
  destination: '/index.html',
})

export const config = { rewrites }
