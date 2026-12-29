// Pointer tilt is additive to the slow turn. No camera, motion sensor or
// animation loop is needed, and a tap still activates the file picker.
export function enableTilt(area) {
  const pose = area.querySelector('.mascot-tilt')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let pending
  function reset() {
    cancelAnimationFrame(pending)
    pose.style.removeProperty('--yaw')
    pose.style.removeProperty('--pitch')
  }
  function follow(event) {
    if (reduced.matches || event.pointerType === 'touch') return
    cancelAnimationFrame(pending)
    pending = requestAnimationFrame(() => {
      const box = area.getBoundingClientRect()
      if (!box.width || !box.height) return
      pose.style.setProperty('--yaw', ((event.clientX - box.left) / box.width - .5) * 14 + 'deg')
      pose.style.setProperty('--pitch', (.5 - (event.clientY - box.top) / box.height) * 10 + 'deg')
    })
  }
  area.addEventListener('pointermove', follow)
  area.addEventListener('pointerleave', reset)
  area.addEventListener('pointercancel', reset)
  reduced.addEventListener('change', reset)
}
