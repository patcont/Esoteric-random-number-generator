// The original 2022 soundtrack (crackling fireplace + ritual music), played the modern way:
// - nothing is downloaded until the first click (preload="none")
// - smaller Opus files where supported, MP3 fallback for older browsers
// - streamed through the Web Audio API, so it can fade in/out smoothly without
//   decoding minutes of audio into memory (important on phones)
// - pauses when the tab is hidden and resumes when you come back

const TRACKS = [
  { name: 'fireplace', volume: 0.85 }, // same mix as 2022
  { name: 'ritual', volume: 0.065 },
]

const probe = document.createElement('audio')
const EXT = probe.canPlayType('audio/ogg; codecs=opus') ? 'opus' : 'mp3'

export function createAmbience() {
  let ctx = null
  let master = null
  let elements = []
  let on = false

  function setup() {
    elements = TRACKS.map(({ name, volume }) => {
      const el = new Audio()
      el.preload = 'none'
      el.loop = true
      el.src = `audio/${name}.${EXT}`
      el.dataset.volume = volume
      return el
    })

    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) {
      // very old browser: plain <audio> volumes
      elements.forEach((el) => (el.volume = Number(el.dataset.volume)))
      return
    }
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    elements.forEach((el) => {
      const gain = ctx.createGain()
      gain.gain.value = Number(el.dataset.volume)
      ctx.createMediaElementSource(el).connect(gain).connect(master)
    })
  }

  function fadeTo(value, seconds) {
    if (!ctx) return
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(value, now + seconds)
  }

  async function play() {
    if (!elements.length) setup()
    await ctx?.resume()
    await Promise.all(elements.map((el) => el.play().catch(() => {})))
    fadeTo(1, 1.5)
  }

  function pause() {
    fadeTo(0, 0.4)
    setTimeout(() => {
      if (!on) elements.forEach((el) => el.pause())
    }, 450)
  }

  // Save battery: stop the audio while the tab is in the background
  document.addEventListener('visibilitychange', () => {
    if (!on) return
    if (document.hidden) elements.forEach((el) => el.pause())
    else play()
  })

  return {
    isOn: () => on,
    toggle() {
      on = !on
      on ? play() : pause()
      return on
    },
  }
}
