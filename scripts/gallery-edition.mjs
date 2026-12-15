// Costa Rica time. Both builds must use the same edition, even across a release boundary.
export function galleryEdition(review, now = Date.now()) {
  return {
    showElephants: review || now >= Date.parse('2026-12-16T18:00:00-06:00'),
    showRoses: review || now >= Date.parse('2026-12-30T18:00:00-06:00'),
  }
}
