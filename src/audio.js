// All sound is generated in the browser, so there are no audio files to load.

let ctx = null
let master = null
const hums = new Map()

function noiseBuffer(seconds = 4) {
  const length = ctx.sampleRate * seconds
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < length; i++) {
    // Brown noise: soft and low, like wind across open land.
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    data[i] = last * 3.5
  }
  return buffer
}

export function startAudio(exhibitIds) {
  if (ctx) return
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  master = ctx.createGain()
  master.gain.value = 0.6
  master.connect(ctx.destination)

  // Ambient wind with a slow swell.
  const wind = ctx.createBufferSource()
  wind.buffer = noiseBuffer()
  wind.loop = true
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 500
  const windGain = ctx.createGain()
  windGain.gain.value = 0.25
  const lfo = ctx.createOscillator()
  lfo.frequency.value = 0.07
  const lfoGain = ctx.createGain()
  lfoGain.gain.value = 0.12
  lfo.connect(lfoGain).connect(windGain.gain)
  wind.connect(filter).connect(windGain).connect(master)
  wind.start()
  lfo.start()

  // A soft tone for each exhibit that grows louder as you walk closer.
  const notes = [110, 146.83, 164.81, 196]
  exhibitIds.forEach((id, i) => {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = notes[i % notes.length]
    const gain = ctx.createGain()
    gain.gain.value = 0
    osc.connect(gain).connect(master)
    osc.start()
    hums.set(id, gain)
  })
}

// distance in metres; silent beyond 7 m
export function setProximity(id, distance) {
  const gain = hums.get(id)
  if (!gain) return
  const level = Math.max(0, 1 - distance / 7) ** 2 * 0.08
  gain.gain.setTargetAtTime(level, ctx.currentTime, 0.2)
}

export function narrate(paragraphs) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(paragraphs.join(' '))
  utterance.rate = 0.95
  utterance.pitch = 0.95
  window.speechSynthesis.speak(utterance)
}

export function stopNarration() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}
