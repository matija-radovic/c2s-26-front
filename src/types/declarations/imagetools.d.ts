// predefined optimizations 
declare module '*?defaultopt' {
  import type { Picture } from 'vite-imagetools'
  const out: Picture
  export default out
}

// per-image optimizations

declare module '*&as=picture' {
  import type { Picture } from 'vite-imagetools'
  const out: Picture
  export default out
}

declare module '*&as=metadata' {
  import type { ImageMetadata } from 'vite-imagetools'
  const out: ImageMetadata
  export default out
}

declare module '*&as=srcset' {
  const out: string
  export default out
}

// Catch-all for &imagetools-tagged imports - resolves to Picture
declare module '*&imagetools' {
  import type { Picture } from 'vite-imagetools'
  const out: Picture
  export default out
}
