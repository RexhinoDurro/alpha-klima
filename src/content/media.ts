/**
 * Media registry. Owner photos (public/photos) come from Alpha Klima's Google
 * Maps listing. Stock clips (public/videos) are from Pexels (free licence, no
 * people), re-encoded to H.264, muted. Mockups (public/mockups) are rendered
 * from code by scripts/mockups/build.py.
 */
export type Video = { mp4: string; poster: string; source: string };

export const videos = {
  hero: {
    mp4: "/videos/hero-dining-cassette.mp4",
    poster: "/videos/hero-dining-cassette.jpg",
    source: "https://www.pexels.com/video/modern-dining-room-with-scenic-views-39576532/",
  },
  commercial: {
    mp4: "/videos/office-cassette.mp4",
    poster: "/videos/office-cassette.jpg",
    source: "https://www.pexels.com/video/a-tilt-down-shot-of-and-empty-conference-room-6951297/",
  },
  gas: {
    mp4: "/videos/outdoor-fan.mp4",
    poster: "/videos/outdoor-fan.jpg",
    source: "https://www.pexels.com/video/outdoor-air-conditioning-unit-in-operation-41269610/",
  },
  cleaning: {
    mp4: "/videos/louvres-open.mp4",
    poster: "/videos/louvres-open.jpg",
    // Cropped to hide the manufacturer's logo.
    source: "https://www.pexels.com/video/modern-indoor-air-conditioner-unit-close-up-31150098/",
  },
  multisplit: {
    mp4: "/videos/villa-living.mp4",
    poster: "/videos/villa-living.jpg",
    source: "https://www.pexels.com/video/modern-minimalist-villa-living-room-interior-34874524/",
  },
  places: {
    mp4: "/videos/living-room.mp4",
    poster: "/videos/living-room.jpg",
    source: "https://www.pexels.com/video/a-modern-living-room-7533207/",
  },
} satisfies Record<string, Video>;
