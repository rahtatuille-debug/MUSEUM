import { useEffect } from 'react'
import { useMuseum } from '../store'
import { startAudio, stopNarration } from '../audio'
import { pointerLock } from './Player'

export function UI({ hall }) {
  const { started, locked, focusedId, activeId, seen, start, close } = useMuseum()
  const active = hall.exhibits.find((e) => e.id === activeId)
  const focused = hall.exhibits.find((e) => e.id === focusedId)

  const enter = () => {
    if (!started) {
      start()
      startAudio(hall.exhibits.map((e) => e.id))
    }
    pointerLock.lock()
  }

  const closePanel = () => {
    stopNarration()
    close()
    pointerLock.lock()
  }

  // Esc or Q also closes the story panel
  useEffect(() => {
    if (!active) return
    const onKey = (e) => (e.code === 'Escape' || e.code === 'KeyQ') && closePanel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!started) {
    return (
      <div className="intro">
        <p className="intro__eyebrow">A digital museum of East Africa</p>
        <h1 className="intro__title">Museum Zero</h1>
        <p className="intro__hall">
          Hall {hall.number} · {hall.title}
        </p>
        <p className="intro__subtitle">{hall.subtitle}</p>
        <button className="intro__enter" onClick={enter}>
          Enter the museum
        </button>
        <p className="intro__controls">
          WASD to walk · Mouse to look · Shift to walk faster · Click or E to examine · Turn your sound on
        </p>
      </div>
    )
  }

  return (
    <>
      <header className="hud">
        <div>
          <p className="hud__hall">Hall {hall.number}</p>
          <p className="hud__title">{hall.title}</p>
        </div>
        <p className="hud__progress">
          {seen.length} / {hall.exhibits.length} exhibits explored
        </p>
      </header>

      {locked && !active && (
        <>
          <div className={`crosshair ${focused ? 'crosshair--active' : ''}`} />
          {focused && (
            <p className="prompt">
              <kbd>Click</kbd> or <kbd>E</kbd> to examine {focused.title}
            </p>
          )}
        </>
      )}

      {!locked && !active && (
        <div className="pause" onClick={enter}>
          <p className="pause__title">Paused</p>
          <p>Click to keep exploring</p>
        </div>
      )}

      {active && (
        <aside className="panel">
          <p className="panel__era">{active.era}</p>
          <h2 className="panel__title">{active.title}</h2>
          {active.story.map((para, i) => (
            <p key={i} className="panel__text">
              {para}
            </p>
          ))}
          <button className="panel__close" onClick={closePanel}>
            Back to the hall
          </button>
          <p className="panel__hint">or press Esc</p>
        </aside>
      )}

      {seen.length === hall.exhibits.length && !active && (
        <p className="complete">Hall complete. Hall 2, The Swahili Coast, opens soon.</p>
      )}
    </>
  )
}
