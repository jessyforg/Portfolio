import type { ProjectScreenshot as Screenshot } from '../../types/project'
import { assetUrl } from '../../utils/assetPaths'
import styles from './ProjectScreenshot.module.css'

interface ProjectScreenshotProps {
  screenshot: Screenshot
  /** The first, above-the-fold screenshot loads immediately; the rest load as they scroll into view. */
  priority?: boolean
}

/** True for phone screenshots (taller than wide). They use smaller files and a narrower layout. */
function isPortrait(screenshot: Screenshot) {
  return screenshot.height > screenshot.width
}

/*
 * File sizes on disk: desktop screenshots come in 960 and 1600px widths, phone screenshots in
 * 480 and 960px (the phone captures are 1080px wide, so a 1600px file would only be upscaled).
 * `sizes` tells the browser how wide each image is drawn, so it picks the smallest file that is sharp.
 */
function sources(screenshot: Screenshot, priority: boolean) {
  if (isPortrait(screenshot)) {
    return {
      small: 480,
      large: 960,
      // Lead phone: fixed 320px column. Gallery phones: 4, 3, or 2 per row (see CaseStudyPage.module.css).
      sizes: priority ? '320px' : '(min-width: 900px) 220px, (min-width: 640px) 30vw, 45vw',
    }
  }
  return { small: 960, large: 1600, sizes: '(min-width: 1260px) 1160px, 92vw' }
}

export function ProjectScreenshot({ screenshot, priority = false }: ProjectScreenshotProps) {
  const { small, large, sizes } = sources(screenshot, priority)
  const file = (width: number) => assetUrl(`${screenshot.basePath}-${String(width)}.webp`)

  return (
    <figure className={styles.figure}>
      <img
        className={styles.image}
        src={file(large)}
        srcSet={`${file(small)} ${String(small)}w, ${file(large)} ${String(large)}w`}
        sizes={sizes}
        width={screenshot.width}
        height={screenshot.height}
        alt={screenshot.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
      <figcaption className={styles.caption}>{screenshot.caption}</figcaption>
    </figure>
  )
}
