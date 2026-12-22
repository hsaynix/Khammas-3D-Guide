
import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  CirclePause,
  Hand,
  Maximize2,
  MessageCircle,
  Minus,
  Send,
  Settings2,
  Smile,
  Sparkles,
  ThumbsUp,
  Waves,
  X,
  Zap,
} from 'lucide-react'

const IDLE = {
  row: 0,
  frames: 6,
  speed: 165,
  loop: true,
  name: 'idle',
}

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
const PET_HEIGHT_RATIO = 13 / 12

const clamp = (value, min, max) =>
  Math.max(min, Math.min(value, max))

const clampToViewport = (x, y, size) => {
  const height = size * PET_HEIGHT_RATIO

  return {
    x: clamp(x, 4, Math.max(4, window.innerWidth - size - 4)),
    y: clamp(y, 4, Math.max(4, window.innerHeight - height - 4)),
  }
}

const panelStyle = (position, size, width, type = 'menu') => {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  const panelWidth = Math.min(
    width,
    Math.max(120, viewportWidth - PANEL_GAP * 2),
  )

  const petHeight = size * PET_HEIGHT_RATIO
  const spaceAbove = position.y - PANEL_GAP * 2
  const spaceBelow =
    viewportHeight - position.y - petHeight - PANEL_GAP * 2

  const openAbove = spaceAbove >= spaceBelow

  const availableHeight = Math.max(
    120,
    Math.min(
      viewportHeight - PANEL_GAP * 2,
      openAbove ? spaceAbove : spaceBelow,
    ),
  )

  const left = clamp(
    position.x + size - panelWidth,
    PANEL_GAP,
    Math.max(PANEL_GAP, viewportWidth - panelWidth - PANEL_GAP),
  )

  const vertical = openAbove
    ? { bottom: viewportHeight - position.y + PANEL_GAP }
    : { top: position.y + petHeight + PANEL_GAP }

  return {
    position: 'fixed',
    width: panelWidth,
    left,
    maxHeight: availableHeight,
    ...vertical,
    ...(type === 'chat'
      ? { height: Math.min(360, availableHeight) }
      : {}),
  }
}

const controlButtonClass =
  'group flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left text-xs font-semibold text-[#172033] transition-all duration-200 hover:border-[#F1E4DF] hover:bg-[#FFF4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97360] disabled:cursor-not-allowed disabled:opacity-40'

const iconBoxClass =
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4EF] text-[#667085] transition-colors group-hover:bg-white group-hover:text-[#EA624F]'

const sectionLabelClass =
  'mb-2 block px-1 text-[9px] font-extrabold tracking-[0.14em] text-[#98A0AE]'

function MenuAction({
  icon: Icon,
  children,
  active = false,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`${controlButtonClass} ${
        active
          ? 'border-[#F9C9BA] bg-[#FFF0EB] text-[#EA624F] hover:bg-[#FFF0EB]'
          : ''
      }`}
    >
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
          active
            ? 'bg-[#F97360] text-white'
            : iconBoxClass
        }`}
      >
        <Icon size={16} strokeWidth={2} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">{children}</span>

      {active && (
        <Check
          size={15}
          className="shrink-0 text-[#EA624F]"
          aria-hidden="true"
        />
      )}
    </button>
  )
}

function ExpressionButton({ icon: Icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[66px] flex-col items-center justify-center gap-2 rounded-xl border border-[#F1E4DF] bg-[#FFFBF8] px-2 py-2 text-[10px] font-semibold text-[#344054] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDBA9B] hover:bg-[#FFF0EB] hover:text-[#EA624F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97360]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#667085] shadow-sm transition-colors group-hover:text-[#EA624F]">
        <Icon size={17} strokeWidth={2} aria-hidden="true" />
      </span>

      {label}
    </button>
  )
}

export default function KhammasPet() {
  const reduceMotion = useReducedMotion()

  const [position, setPosition] = useState(() => ({
    x:
      typeof window === 'undefined'
        ? 24
        : Math.max(12, window.innerWidth - 160),
    y:
      typeof window === 'undefined'
        ? 24
        : Math.max(12, window.innerHeight - 175),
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
    {
      id: 1,
      from: 'khammas',
      text: "Hi! I'm Khammas. Click me, drag me, or choose an action! 👋",
    },
  ])

  const positionRef = useRef(position)
  const pointerRef = useRef(null)

  const dragOffsetRef = useRef({
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
  })

  const movedRef = useRef(false)
  const walkTargetRef = useRef(null)

  const actionTimeoutRef = useRef(null)
  const messageIdRef = useRef(1)

  const characterRef = useRef(null)
  const menuRef = useRef(null)
  const inputRef = useRef(null)
  const messagesRef = useRef(null)

  const updatePosition = useCallback((nextPosition) => {
    positionRef.current = nextPosition
    setPosition(nextPosition)
  }, [])

  const play = useCallback((name) => {
    const nextAction = ACTIONS[name] || IDLE

    window.clearTimeout(actionTimeoutRef.current)

    setFrame(0)
    setAction(nextAction)

    if (!nextAction.loop) {
      actionTimeoutRef.current = window.setTimeout(() => {
        setAction(IDLE)
        setFrame(0)
      }, nextAction.frames * nextAction.speed)
    }
  }, [])

  const stopMovement = useCallback(() => {
    window.clearTimeout(actionTimeoutRef.current)
    setAction(IDLE)
    setFrame(0)
  }, [])

  // Sprite animation
  useEffect(() => {
    if (reduceMotion) return

    const timer = window.setInterval(() => {
      setFrame((current) => (current + 1) % action.frames)
    }, action.speed)

    return () => window.clearInterval(timer)
  }, [action, reduceMotion])

  // Track pointer position
  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerRef.current = {
        x: event.clientX,
        y: event.clientY,
      }
    }

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  // Follow mouse or wander
  useEffect(() => {
    if (reduceMotion) return

    const timer = window.setInterval(() => {
      if (
        dragging ||
        menuOpen ||
        chatOpen ||
        (!followMouse && !wander)
      ) {
        return
      }

      if (!['idle', 'walk-left', 'walk-right'].includes(action.name)) {
        return
      }

      const current = positionRef.current

      const center = {
        x: current.x + size / 2,
        y: current.y + (size * PET_HEIGHT_RATIO) / 2,
      }

      let target = null

      if (followMouse && pointerRef.current) {
        target = pointerRef.current
      } else if (wander) {
        if (
          !walkTargetRef.current ||
          Math.hypot(
            walkTargetRef.current.x - center.x,
            walkTargetRef.current.y - center.y,
          ) < 24
        ) {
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
        if (
          action.name === 'walk-left' ||
          action.name === 'walk-right'
        ) {
          stopMovement()
        }

        return
      }

      const step = Math.min(distance, 4.2)

      const nextPosition = clampToViewport(
        current.x + (dx / distance) * step,
        current.y + (dy / distance) * step,
        size,
      )

      updatePosition(nextPosition)

      const walkName = dx >= 0 ? 'walk-right' : 'walk-left'

      if (action.name !== walkName) {
        window.clearTimeout(actionTimeoutRef.current)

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

    return () => window.clearInterval(timer)
  }, [
    action,
    chatOpen,
    dragging,
    followMouse,
    menuOpen,
    reduceMotion,
    size,
    stopMovement,
    updatePosition,
    wander,
  ])

  // Keep Khammas inside viewport
  useEffect(() => {
    const handleResize = () => {
      const current = positionRef.current

      updatePosition(
        clampToViewport(current.x, current.y, size),
      )
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [size, updatePosition])

  // Cleanup
  useEffect(() => {
    return () => {
      window.clearTimeout(actionTimeoutRef.current)
    }
  }, [])

  // Focus menu
  useEffect(() => {
    if (menuOpen) {
      menuRef.current?.querySelector('button')?.focus()
    }
  }, [menuOpen])

  // Focus chat input
  useEffect(() => {
    if (chatOpen) {
      inputRef.current?.focus()
    }
  }, [chatOpen])

  // Scroll to latest message
  useEffect(() => {
    const list = messagesRef.current

    if (list) {
      list.scrollTop = list.scrollHeight
    }
  }, [chatMessages, chatOpen])

  // Escape closes panels
  useEffect(() => {
    if (!menuOpen && !chatOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setChatOpen(false)
        characterRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, chatOpen])

  const closePanels = () => {
    setMenuOpen(false)
    setChatOpen(false)
    characterRef.current?.focus()
  }

  const toggleMenu = () => {
    setChatOpen(false)
    setMenuOpen((open) => !open)
  }

  const toggleChat = () => {
    setMenuOpen(false)
    setChatOpen((open) => !open)
  }

  const runFromMenu = (command) => {
    command()
    closePanels()
  }

  const changeSize = () => {
    const currentIndex = SIZES.indexOf(size)
    const nextIndex = (currentIndex + 1) % SIZES.length
    const nextSize = SIZES[nextIndex]
    const current = positionRef.current

    setSize(nextSize)

    updatePosition(
      clampToViewport(current.x, current.y, nextSize),
    )
  }

  // Start dragging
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
    setChatOpen(false)

    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture may not be available.
    }
  }

  // Move while dragging
  const moveDrag = (event) => {
    if (!dragging) return

    event.preventDefault()

    const { x, y, startX, startY } = dragOffsetRef.current

    const distance = Math.hypot(
      event.clientX - startX,
      event.clientY - startY,
    )

    if (!movedRef.current && distance < DRAG_THRESHOLD) {
      return
    }

    movedRef.current = true

    updatePosition(
      clampToViewport(
        event.clientX - x,
        event.clientY - y,
        size,
      ),
    )
  }

  // End dragging
  const endDrag = () => {
    if (!dragging) return

    setDragging(false)

    if (movedRef.current) {
      setFollowMouse(false)
      setWander(false)
      stopMovement()
    }
  }

  // Character click
  const handlePetClick = () => {
    if (movedRef.current) {
      movedRef.current = false
      return
    }

    toggleChat()
    play('wave')
  }

  // Demo chat
  const sendChat = (event) => {
    event.preventDefault()

    const value = chatText.trim()

    if (!value) return

    const lower = value.toLowerCase()

    let reply =
      "I'm still learning, but I'm happy to keep you company! 👋"

    if (/\b(hi|hello|hey)\b/.test(lower)) {
      reply = 'Hey there! 👋 Great to see you!'
    } else if (lower.includes('name')) {
      reply = "I'm Khammas, your little browser companion!"
    } else if (lower.includes('how are')) {
      reply = "I'm doing great! Thanks for asking. 😊"
    } else if (lower.includes('love')) {
      reply = 'Aww! Sending you a big virtual hug!'
    } else if (lower.includes('joke')) {
      reply = 'Why did the computer get cold? It left its Windows open! 😂'
    } else if (lower.includes('thank')) {
      reply = "You're very welcome!"
    } else if (lower.includes('help')) {
      reply =
        'I can wave, jump, walk around, and chat with you. Website AI assistance is coming later!'
    }

    setChatMessages((items) => [
      ...items,
      {
        id: ++messageIdRef.current,
        from: 'you',
        text: value,
      },
      {
        id: ++messageIdRef.current,
        from: 'khammas',
        text: reply,
      },
    ])

    setChatText('')
    play('jump')
  }

  const column = frame % 8
  const row = action.row

  const characterStyle = {
    backgroundImage: `url("${import.meta.env.BASE_URL}images/khammas.webp")`,
    backgroundSize: '800% 1100%',
    backgroundPosition: `${(column / 7) * 100}% ${(row / 10) * 100}%`,
    backgroundRepeat: 'no-repeat',
    filter: 'drop-shadow(0 8px 12px rgb(23 32 51 / 16%))',
  }

  return (
    <div
      className={`pointer-events-none fixed z-[2147483000] isolate select-none touch-none ${
        dragging ? 'is-dragging' : ''
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size}px`,
        height: `${size * PET_HEIGHT_RATIO}px`,
      }}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Character */}
      <button
        ref={characterRef}
        type="button"
        className="pointer-events-auto absolute inset-0 block h-full w-full cursor-grab touch-none border-0 bg-transparent p-0 transition-transform duration-150 hover:-translate-y-1 active:cursor-grabbing focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97360]"
        aria-label="Khammas. Click to chat or drag to move."
        title="Click to chat. Drag to move."
        onPointerDown={startDrag}
        onContextMenu={(event) => {
          event.preventDefault()
          toggleMenu()
        }}
        aria-expanded={chatOpen}
        onClick={handlePetClick}
        style={characterStyle}
      />

      {/* Menu toggle */}
      <button
        type="button"
        className="pointer-events-auto absolute -right-1 top-1 z-[3] flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#F1E4DF] bg-white text-[#172033] opacity-100 shadow-md transition-all duration-200 hover:scale-110 hover:bg-[#F97360] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97360] sm:opacity-0 sm:hover:opacity-100 sm:focus-visible:opacity-100"
        onPointerDown={(event) => event.stopPropagation()}
        aria-label="Open Khammas menu"
        aria-expanded={menuOpen}
        aria-controls="khammas-pet-menu"
        onClick={toggleMenu}
      >
        <Settings2 size={16} aria-hidden="true" />
      </button>

      {/* Controls menu */}
      {menuOpen && (
        <div
          id="khammas-pet-menu"
          ref={menuRef}
          role="group"
          aria-label="Khammas controls"
          className="pointer-events-auto fixed z-[2147483001] overflow-y-auto overscroll-contain rounded-[20px] border border-[#F1E4DF] bg-white p-3 text-[#172033] shadow-[0_20px_55px_rgba(23,32,51,0.13)]"
          style={panelStyle(position, size, 250)}
          onPointerDown={(event) => event.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#F1E4DF] px-1 pb-3 pt-1">
            <div>
              <span className="mb-1 block text-[9px] font-extrabold tracking-[0.15em] text-[#EA624F]">
                PERSONALIZE
              </span>
              <h3 className="text-[16px] font-extrabold tracking-tight text-[#172033]">
                Khammas Control
              </h3>
              <p className="mt-1 text-[10px] text-[#667085]">
                Make Khammas yours.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0EB] text-[#EA624F]">
              <Sparkles size={19} aria-hidden="true" />
            </div>
          </div>

          {/* Movement */}
          <div className="mt-3">
            <span className={sectionLabelClass}>MOVEMENT</span>

            <div className="space-y-1">
              <MenuAction
                icon={ArrowUpRight}
                active={followMouse}
                disabled={Boolean(reduceMotion)}
                onClick={() =>
                  runFromMenu(() => {
                    setFollowMouse(true)
                    setWander(false)
                  })
                }
              >
                Follow mouse
              </MenuAction>

              <MenuAction
                icon={Waves}
                active={wander}
                disabled={Boolean(reduceMotion)}
                onClick={() =>
                  runFromMenu(() => {
                    setFollowMouse(false)
                    setWander(true)
                    walkTargetRef.current = null
                  })
                }
              >
                Walk around
              </MenuAction>

              <MenuAction
                icon={CirclePause}
                active={!followMouse && !wander}
                onClick={() =>
                  runFromMenu(() => {
                    setFollowMouse(false)
                    setWander(false)
                    stopMovement()
                  })
                }
              >
                Stay here
              </MenuAction>
            </div>

            {reduceMotion && (
              <p className="mt-2 px-2 text-[10px] leading-relaxed text-[#667085]">
                Movement is disabled by your reduced-motion preference.
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="my-3 h-px bg-[#F1E4DF]" />

          {/* Expressions */}
          <div>
            <span className={sectionLabelClass}>EXPRESSIONS</span>

            <div className="grid grid-cols-3 gap-2">
              <ExpressionButton
                icon={Zap}
                label="Jump"
                onClick={() => runFromMenu(() => play('jump'))}
              />

              <ExpressionButton
                icon={Hand}
                label="Wave"
                onClick={() => runFromMenu(() => play('wave'))}
              />

              <ExpressionButton
                icon={ThumbsUp}
                label="Thumbs up"
                onClick={() => runFromMenu(() => play('thumbs'))}
              />

              <ExpressionButton
                icon={Minus}
                label="Sad"
                onClick={() => runFromMenu(() => play('sad'))}
              />

              <ExpressionButton
                icon={Smile}
                label="Think"
                onClick={() => runFromMenu(() => play('think'))}
              />
            </div>
          </div>

          {/* Divider */}
          <div className="my-3 h-px bg-[#F1E4DF]" />

          {/* Settings */}
          <div>
            <span className={sectionLabelClass}>APPEARANCE</span>

            <MenuAction
              icon={Maximize2}
              onClick={() => runFromMenu(changeSize)}
            >
              Change size
              <span className="ml-auto rounded-md bg-[#FFF0EB] px-2 py-1 text-[9px] font-bold text-[#EA624F]">
                {size}px
              </span>
            </MenuAction>
          </div>

          {/* Chat shortcut */}
          <button
            type="button"
            onClick={toggleChat}
            className="mt-3 flex min-h-11 w-full items-center gap-3 rounded-xl bg-[#F97360] px-3 py-2.5 text-left text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA624F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97360] focus-visible:ring-offset-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
              <MessageCircle size={17} aria-hidden="true" />
            </span>

            <span className="flex-1">Chat with Khammas</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-[9px] text-[#98A0AE]">
            Khammas · Your website companion
          </p>
        </div>
      )}

      {/* Chat window */}
      {chatOpen && (
        <section
          role="dialog"
          aria-label="Chat with Khammas"
          aria-modal="false"
          className="pointer-events-auto fixed z-[2147483001] flex min-h-[180px] flex-col overflow-hidden rounded-[20px] border border-[#F1E4DF] bg-white text-[#172033] shadow-[0_20px_55px_rgba(23,32,51,0.13)]"
          style={panelStyle(position, size, 320, 'chat')}
          onPointerDown={(event) => event.stopPropagation()}
        >
          {/* Chat header */}
          <div className="flex flex-none items-center justify-between border-b border-[#F1E4DF] bg-[#FFF4EF] px-3 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97360] text-sm font-extrabold text-white">
                K
              </span>

              <span className="flex flex-col gap-1">
                <strong className="text-[13px] font-extrabold text-[#172033]">
                  Khammas
                </strong>

                <small className="flex items-center gap-1.5 text-[10px] text-[#667085]">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  Your website companion
                </small>
              </span>
            </div>

            <button
              type="button"
              aria-label="Close chat"
              onClick={closePanels}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#667085] transition-colors hover:bg-[#FFF0EB] hover:text-[#EA624F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97360]"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={messagesRef}
            role="log"
            aria-label="Conversation"
            aria-live="polite"
            tabIndex={0}
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain bg-white p-3"
          >
            {chatMessages.map((item) => (
              <div
                key={item.id}
                className={`max-w-[88%] rounded-xl px-3 py-2.5 text-xs leading-relaxed [overflow-wrap:anywhere] ${
                  item.from === 'you'
                    ? 'self-end rounded-br-sm border border-[#F97360] bg-[#F97360] text-white'
                    : 'self-start rounded-bl-sm border border-[#F1E4DF] bg-[#FFF4EF] text-[#172033]'
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>

          {/* Chat input */}
          <form
            className="flex flex-none items-center gap-2 border-t border-[#F1E4DF] bg-white p-3"
            onSubmit={sendChat}
          >
            <input
              ref={inputRef}
              maxLength={200}
              autoComplete="off"
              value={chatText}
              onChange={(event) => setChatText(event.target.value)}
              placeholder="Message Khammas..."
              aria-label="Message Khammas"
              className="h-10 min-w-0 flex-1 rounded-xl border border-[#F1E4DF] bg-[#FFFBF8] px-3 text-xs text-[#172033] outline-none transition placeholder:text-[#98A0AE] focus:border-[#F97360] focus:ring-2 focus:ring-[#F97360]/15"
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={!chatText.trim()}
              className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-[#F97360] text-white transition-all hover:bg-[#EA624F] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97360] focus-visible:ring-offset-2"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="flex-none bg-white pb-2 text-center text-[9px] text-[#98A0AE]">
            Browser demo · AI coming later
          </div>
        </section>
      )}
    </div>
  )
}
