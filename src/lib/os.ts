export type DetectedOS = 'macOS' | 'Windows' | 'Linux'

export function detectOS(): DetectedOS {
  if (typeof navigator === 'undefined') return 'Windows'

  const ua = navigator.userAgent
  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string }
  }
  const platform = nav.userAgentData?.platform ?? navigator.platform ?? ''

  const haystack = `${ua} ${platform}`.toLowerCase()

  if (/mac|iphone|ipad|ipod/.test(haystack)) return 'macOS'
  if (/linux|android/.test(haystack)) return 'Linux'
  return 'Windows'
}

export function downloadFileName(os: DetectedOS): string {
  switch (os) {
    case 'macOS':
      return 'Lensly-1.0.0-mac.dmg'
    case 'Linux':
      return 'Lensly-1.0.0-linux.AppImage'
    default:
      return 'Lensly-1.0.0-win.exe'
  }
}
