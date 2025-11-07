import Lenis from 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis/+esm'

const lenis = new Lenis({
  duration: 0.3,
  easing: t => t<0.5 ? 2*t*t : -1+(4-2*t)*t,
  wheelMultiplier: 0.7,
  smooth: true,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)
