import type { MediaAsset, Project } from '../../lib/api/types'
import type { LightboxImage } from '../ui/Lightbox'

export interface ProjectImage extends LightboxImage {
  media: MediaAsset
}

/** Capa e galeria, por esta ordem e sem repetir a capa quando também está na galeria. */
export function projectImages(project: Project): ProjectImage[] {
  const { cover, gallery } = project
  const caption = gallery.find((item) => item.media.url === cover?.url)?.caption ?? null
  return [
    ...(cover ? [{ media: cover, caption }] : []),
    ...gallery.filter((item) => item.media.url !== cover?.url),
  ].map((item) => ({ media: item.media, url: item.media.url, alt: item.media.alt, caption: item.caption }))
}
