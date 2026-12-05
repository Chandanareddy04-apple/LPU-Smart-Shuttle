/**
 * Image Map – single source of truth for all image slots.
 * Swap any placeholder by updating the path here; zero component changes needed.
 */

export type ImageSlot =
  | 'hero-campus'
  | 'about-campus'
  | 'map-preview'
  | 'shuttle-1'
  | 'shuttle-2'
  | 'shuttle-3'
  | 'stop-main-gate'
  | 'stop-block32'
  | 'stop-block34'
  | 'stop-unimall'
  | 'stop-library'
  | 'stop-medical'
  | 'design-thinking-empathy'
  | 'design-thinking-prototype'
  | 'persona-1'
  | 'persona-2'
  | 'persona-3'

type ImageConfig = {
  src: string
  alt: string
  gradient?: string // placeholder gradient when image missing
}

export const imageMap: Record<ImageSlot, ImageConfig> = {
  'hero-campus': {
    src: '/assets/hero-campus.jpg',
    alt: 'LPU Campus aerial view',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 50%, #0c4a6e 100%)',
  },
  'about-campus': {
    src: '/assets/about-campus.jpg',
    alt: 'LPU Campus main building',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 100%)',
  },
  'map-preview': {
    src: '/assets/map-preview.jpg',
    alt: 'Campus map overview',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #1e3a8a 100%)',
  },
  'shuttle-1': {
    src: '/assets/shuttle-1.jpg',
    alt: 'LPU campus shuttle bus',
    gradient: 'linear-gradient(135deg, #1e40af 0%, #4f46e5 100%)',
  },
  'shuttle-2': {
    src: '/assets/shuttle-2.jpg',
    alt: 'LPU electric shuttle',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #0891b2 100%)',
  },
  'shuttle-3': {
    src: '/assets/shuttle-3.jpg',
    alt: 'LPU shuttle at stop',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 100%)',
  },
  'stop-main-gate': {
    src: '/assets/stop-main-gate.jpg',
    alt: 'LPU Main Gate bus stop',
    gradient: 'linear-gradient(135deg, #1e40af 0%, #0891b2 100%)',
  },
  'stop-block32': {
    src: '/assets/stop-block32.jpg',
    alt: 'Block 32 bus stop',
    gradient: 'linear-gradient(135deg, #312e81 0%, #1e3a8a 100%)',
  },
  'stop-block34': {
    src: '/assets/stop-block34.jpg',
    alt: 'Block 34 bus stop',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #1e40af 100%)',
  },
  'stop-unimall': {
    src: '/assets/stop-unimall.jpg',
    alt: 'Uni Mall bus stop',
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #1e3a8a 100%)',
  },
  'stop-library': {
    src: '/assets/stop-library.jpg',
    alt: 'Library Complex bus stop',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #064e3b 100%)',
  },
  'stop-medical': {
    src: '/assets/stop-medical.jpg',
    alt: 'Medical Centre bus stop',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #0c4a6e 100%)',
  },
  'design-thinking-empathy': {
    src: '/assets/design-thinking-empathy.jpg',
    alt: 'Design thinking empathy research',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 100%)',
  },
  'design-thinking-prototype': {
    src: '/assets/design-thinking-prototype.jpg',
    alt: 'Design thinking prototype testing',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #1e40af 100%)',
  },
  'persona-1': {
    src: '/assets/persona-student.jpg',
    alt: 'Student persona – Priya',
    gradient: 'linear-gradient(135deg, #1e40af 0%, #4f46e5 100%)',
  },
  'persona-2': {
    src: '/assets/persona-driver.jpg',
    alt: 'Driver persona – Rajan',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #0891b2 100%)',
  },
  'persona-3': {
    src: '/assets/persona-admin.jpg',
    alt: 'Admin persona – Dr. Mehta',
    gradient: 'linear-gradient(135deg, #7c2d12 0%, #1e3a8a 100%)',
  },
}

/**
 * Returns the src. If the image doesn't load, the component should fall back
 * to the gradient placeholder via onError.
 */
export function getImage(slot: ImageSlot): ImageConfig {
  return imageMap[slot]
}
