import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import './KhammasPet.css'

const IDLE = { row: 0, frames: 6, speed: 165, loop: true, name: 'idle' }
const ACTIONS = {
  jump: { row: 4, frames: 7, speed: 115, loop: false, name: 'jump' },
  wave: { row: 3, frames: 6, speed: 155, loop: false, name: 'wave' },
  thumbs: { row: 6, frames: 6, speed: 170, loop: false, name: 'thumbs' },
  sad: { row: 5, frames: 8, speed: 155, loop: false, name: 'sad' },
  think: { row: 7, frames: 6, speed: 150, loop: false, name: 'think' },
}

const SIZES = [104, 132, 164]
const DRAG_THRESHOLD = 5
const PANEL_GAP = 8

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const clampToViewport = (x, y, size) => ({
  x: clamp(x, 4, window.innerWidth - size - 4),
  y: clamp(y, 4, window.innerHeight - size * 13 / 12 - 4),
})

// Opens a panel on the roomier side of the pet and keeps it inside the viewport.
const panelStyle = ({ x, y }, size, width) => {
  const panelWidth = Math.min(width, window.innerWidth - PANEL_GAP * 2)
  const petHeight = size * 13 / 12
  const spaceAbove = y
  const spaceBelow = window.innerHeight - y - petHeight
  const vertical = spaceAbove >= spaceBelow
    ? { bottom: window.innerHeight - y + PANEL_GAP, maxHeight: spaceAbove - PANEL_GAP * 2 }
    : { top: y + petHeight + PANEL_GAP, maxHeight: spaceBelow - PANEL_GAP * 2 }

  return {
    width: panelWidth,
    left: clamp(x + size - panelWidth, PANEL_GAP, window.innerWidth - panelWidth - PANEL_GAP),
    ...vertical,
  }
}

export default function KhammasPet() {
  const reduceMotion = useReducedMotion()
  const [position, setPosition] = useState(() => ({
    x: typeof window === 'undefined' ? 24 : Math.max(12, window.innerWidth - 160),
    y: typeof window === 'undefined' ? 24 : Math.max(12, window.innerHeight - 175),
  }))
  const [size, setSize] = useState(132)
  const [action, setAction] = useState(IDLE)
  const [frame, setFrame] = useState(0)
  const [followMouse, setFollowMouse] = useState(() => !reduceMotion)
  const [wander, setWander] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatText, setChatText] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { from: 'khammas', text: "Hi! I'm Khammas. Click me, drag me, or choose an action! 💜" },
  ])

  const positionRef = useRef(position)
  const pointerRef = useRef(null)
  const dragOffsetRef = useRef({ x: 0, y: 0 })
  const movedRef = useRef(false)
  const walkTargetRef = useRef(null)
  const actionTimeoutRef = useRef(null)
  const characterRef = useRef(null)
  const menuRef = useRef(null)
  const inputRef = useRef(null)
  const messagesRef = useRef(null)

  const updatePosition = useCallback((next) => {
    positionRef.current = next
    setPosition(next)
  }, [])

  const play = useCallback((name) => {
    const nextAction = ACTIONS[name] || IDLE
    clearTimeout(actionTimeoutRef.current)
    setFrame(0)
    setAction(nextAction)
    if (!nextAction.loop) {
      actionTimeoutRef.current = setTimeout(() => {
        setAction(IDLE)
        setFrame(0)
      }, nextAction.frames * nextAction.speed)
    }
  }, [])

  // Animate the correct row and frame of the original 8 x 11 sprite sheet.
  useEffect(() => {
    if (reduceMotion && action.name === 'idle') return
    const timer = setInterval(() => {
      setFrame(current => (current + 1) % action.frames)
    }, action.speed)
    return () => clearInterval(timer)
  }, [action, reduceMotion])

  // Remember the pointer anywhere in the page, not only over the character.
  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerRef.current = { x: event.clientX, y: event.clientY }
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  // Follow the pointer or wander around the visible browser window.
  useEffect(() => {
    const timer = setInterval(() => {
      if (dragging || menuOpen || chatOpen || (!followMouse && !wander)) return
      if (!['idle', 'walk-left', 'walk-right'].includes(action.name)) return

      const current = positionRef.current
      const center = { x: current.x + size / 2, y: current.y + size * 13 / 24 }
      let target = null

      if (followMouse && pointerRef.current) {
        target = pointerRef.current
      } else if (wander) {
        if (!walkTargetRef.current || Math.hypot(
          walkTargetRef.current.x - center.x,
          walkTargetRef.current.y - center.y,
        ) < 24) {
          walkTargetRef.current = {
            x: 40 + Math.random() * Math.max(40, window.innerWidth - 80),
            y: 60 + Math.random() * Math.max(40, window.innerHeight - 120),
          }
        }
        target = walkTargetRef.current
      }

      if (!target) return
      const dx = target.x - center.x
      const dy = target.y - center.y
      const distance = Math.hypot(dx, dy)

      if (distance < 125) {
        if (action.name === 'walk-left' || action.name === 'walk-right') {
          setAction(IDLE)
          setFrame(0)
        }
        return
      }

      const step = Math.min(distance, 4.2)
      updatePosition(clampToViewport(
        current.x + (dx / distance) * step,
        current.y + (dy / distance) * step,
        size,
      ))

      const walkName = dx >= 0 ? 'walk-right' : 'walk-left'
      if (action.name !== walkName) {
        clearTimeout(actionTimeoutRef.current)
        setAction({
          row: dx >= 0 ? 1 : 2,
          frames: 8,
          speed: 110,
          loop: true,
          name: walkName,
        })
        setFrame(0)
      }
    }, 40)

    return () => clearInterval(timer)
  }, [action, chatOpen, dragging, followMouse, menuOpen, size, updatePosition, wander])

  // Keep Khammas inside the viewport when the browser is resized.
  useEffect(() => {
    const handleResize = () => {
      const current = positionRef.current
      updatePosition(clampToViewport(current.x, current.y, size))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [size, updatePosition])

  useEffect(() => () => clearTimeout(actionTimeoutRef.current), [])

  useEffect(() => {
    if (menuOpen) menuRef.current?.querySelector('button')?.focus()
  }, [menuOpen])

  useEffect(() => {
    if (chatOpen) inputRef.current?.focus()
  }, [chatOpen])

  useEffect(() => {
    const list = messagesRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [chatMessages, chatOpen])

  const closePanels = () => {
    setMenuOpen(false)
    setChatOpen(false)
    characterRef.current?.focus()
  }

  const toggleMenu = () => {
    setChatOpen(false)
    setMenuOpen(open => !open)
  }

  const toggleChat = () => {
    setMenuOpen(false)
    setChatOpen(open => !open)
  }

  const runFromMenu = (command) => {
    command()
    closePanels()
  }

  const changeSize = () => {
    const nextSize = SIZES[(SIZES.indexOf(size) + 1) % SIZES.length]
    const current = positionRef.current
    setSize(nextSize)
    updatePosition(clampToViewport(current.x, current.y, nextSize))
  }

  const startDrag = (event) => {
    if (event.button !== undefined && event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    movedRef.current = false
    dragOffsetRef.current = {
      x: event.clientX - positionRef.current.x,
      y: event.clientY - positionRef.current.y,
      startX: event.clientX,
      startY: event.clientY,
    }
    setDragging(true)
    setMenuOpen(false)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const moveDrag = (event) => {
    if (!dragging) return
    event.preventDefault()
    const { x, y, startX, startY } = dragOffsetRef.current
    // Ignore tiny hand jitter so a click is not mistaken for a drag.
    if (!movedRef.current && Math.hypot(event.clientX - startX, event.clientY - startY) < DRAG_THRESHOLD) return
    movedRef.current = true
    updatePosition(clampToViewport(event.clientX - x, event.clientY - y, size))
  }

  const endDrag = () => {
    if (!dragging) return
    setDragging(false)
    if (movedRef.current) {
      setFollowMouse(false)
      setWander(false)
      setAction(IDLE)
    }
  }

  const handlePetClick = () => {
    if (movedRef.current) {
      movedRef.current = false
      return
    }
    toggleChat()
    play('wave')
  }

  const sendChat = (event) => {
    event.preventDefault()
    const value = chatText.trim()
    if (!value) return
    const lower = value.toLowerCase()
    let reply = "I'm still learning, but I'm happy to keep you company! 💜"
    if (/\b(hi|hello|hey)\b/.test(lower)) reply = 'Hey there! 👋 Great to see you!'
    else if (lower.includes('name')) reply = "I'm Khammas, your little browser companion!"
    else if (lower.includes('how are')) reply = "I'm doing great! Thanks for asking. 😊"
    else if (lower.includes('love')) reply = 'Aww! Sending you a big virtual hug! 💜'
    else if (lower.includes('joke')) reply = 'Why did the computer get cold? It left its Windows open! 😂'
    else if (lower.includes('thank')) reply = "You're very welcome! 💜"
    setChatMessages(items => [...items, { from: 'you', text: value }, { from: 'khammas', text: reply }])
    setChatText('')
    play('jump')
  }

  const column = frame % 8
  const row = action.row

  return (
    <div
      className={`khammas-pet-root${dragging ? ' is-dragging' : ''}`}
      style={{ left: `${position.x}px`, top: `${position.y}px`, '--pet-size': `${size}px` }}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={event => { if (event.key === 'Escape' && (menuOpen || chatOpen)) closePanels() }}
    >
      <button
        ref={characterRef}
        type="button"
        className="khammas-pet-character"
        aria-label="Khammas. Click to chat, drag to move, right-click for options."
        onPointerDown={startDrag}
        onContextMenu={event => { event.preventDefault(); toggleMenu() }}
        aria-expanded={chatOpen}
        onClick={handlePetClick}
        style={{
          backgroundPosition: `${(column / 7) * 100}% ${(row / 10) * 100}%`,
        }}
      />

      <button
        type="button"
        className="khammas-pet-menu-toggle"
        onPointerDown={event => event.stopPropagation()}
        aria-label="Open Khammas menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        ⋯
      </button>

      {menuOpen && (
        <div ref={menuRef} role="group" aria-label="Khammas controls" className="khammas-pet-menu" style={panelStyle(position, size, 194)} onPointerDown={event => event.stopPropagation()}>
          <div className="khammas-pet-menu-title">Khammas controls</div>
          <button type="button" aria-pressed={followMouse} onClick={() => runFromMenu(() => { setFollowMouse(true); setWander(false) })}>Follow mouse</button>
          <button type="button" aria-pressed={wander} onClick={() => runFromMenu(() => { setFollowMouse(false); setWander(true); walkTargetRef.current = null })}>Walk around</button>
          <button type="button" aria-pressed={!followMouse && !wander} onClick={() => runFromMenu(() => { setFollowMouse(false); setWander(false); setAction(IDLE) })}>Stay here</button>
          <div className="khammas-pet-menu-divider" />
          <button type="button" onClick={() => runFromMenu(() => play('jump'))}>⬆ Jump</button>
          <button type="button" onClick={() => runFromMenu(() => play('wave'))}>👋 Wave</button>
          <button type="button" onClick={() => runFromMenu(() => play('thumbs'))}>👍 Thumbs up</button>
          <button type="button" onClick={() => runFromMenu(() => play('sad'))}>☹ Sad</button>
          <button type="button" onClick={() => runFromMenu(() => play('think'))}>🤔 Think</button>
          <div className="khammas-pet-menu-divider" />
          <button type="button" onClick={() => runFromMenu(changeSize)}>↔ Change size</button>
          <button type="button" onClick={toggleChat}>💬 Chat</button>
        </div>
      )}

      {chatOpen && (
        <div role="dialog" aria-label="Chat with Khammas" className="khammas-pet-chat" style={panelStyle(position, size, 300)} onPointerDown={event => event.stopPropagation()}>
          <div className="khammas-pet-chat-head">
            <span><i /> Khammas</span>
            <button type="button" aria-label="Close chat" onClick={closePanels}>×</button>
          </div>
          <div ref={messagesRef} role="log" aria-label="Conversation" tabIndex={0} className="khammas-pet-chat-messages">
            {chatMessages.map((item, index) => (
              <div key={index} className={`khammas-pet-chat-message ${item.from}`}>
                {item.text}
              </div>
            ))}
          </div>
          <form className="khammas-pet-chat-form" onSubmit={sendChat}>
            <input ref={inputRef} maxLength={200} autoComplete="off" value={chatText} onChange={event => setChatText(event.target.value)} placeholder="Message Khammas..." aria-label="Message Khammas" />
            <button type="submit" aria-label="Send message">➤</button>
          </form>
          <div className="khammas-pet-demo-label">Browser demo · AI coming later</div>
        </div>
      )}
    </div>
  )
}
