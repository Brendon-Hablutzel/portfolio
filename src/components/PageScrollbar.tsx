import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'

const TRACK_INSET = 4
const MIN_THUMB_HEIGHT = 32

/** Drawn over the page, since the native scrollbar takes up width and shifts the layout. */
export default function PageScrollbar() {
  const [scrollable, setScrollable] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [thumb, setThumb] = useState({ height: 0, top: 0 })

  // how far the page scrolls for each pixel the thumb moves
  const scrollPerPixel = useRef(0)
  const dragStart = useRef({ pointer: 0, scroll: 0 })

  useEffect(() => {
    function measure() {
      const viewportHeight = document.documentElement.clientHeight
      const contentHeight = document.documentElement.scrollHeight
      const maxScroll = contentHeight - viewportHeight

      setScrollable(maxScroll > 1)

      // keep the last geometry while fading out so the thumb doesn't jump
      if (maxScroll <= 1) {
        return
      }

      const trackHeight = viewportHeight - TRACK_INSET * 2
      const proportional = trackHeight * (viewportHeight / contentHeight)
      const height = Math.min(
        trackHeight,
        Math.max(MIN_THUMB_HEIGHT, proportional)
      )
      const travel = trackHeight - height

      scrollPerPixel.current = travel > 0 ? maxScroll / travel : 0
      setThumb({
        height,
        top: TRACK_INSET + (window.scrollY / maxScroll) * travel,
      })
    }

    // elements sliding into place can make the page taller for a moment without resizing
    // the body, so also measure again as their styles change, at most once a frame
    let frame = 0
    const mutationObserver = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    mutationObserver.observe(document.body, {
      attributeFilter: ['style'],
      childList: true,
      subtree: true,
    })

    // the body resizes whenever the page content grows or shrinks
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(document.body)

    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    measure()

    return () => {
      cancelAnimationFrame(frame)
      mutationObserver.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault()

    setDragging(true)
    dragStart.current = { pointer: event.clientY, scroll: window.scrollY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) {
      return
    }

    const delta = event.clientY - dragStart.current.pointer

    // the page scrolls smoothly by default, which would lag behind the pointer
    window.scrollTo({
      top: dragStart.current.scroll + delta * scrollPerPixel.current,
      behavior: 'instant',
    })
  }

  return (
    <div
      aria-hidden="true"
      className={`group fixed top-0 right-0 z-30 w-3.5 touch-none transition-opacity duration-300 motion-reduce:transition-none ${scrollable ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      onPointerCancel={() => setDragging(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDragging(false)}
      style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
    >
      <div
        className={`absolute inset-y-0 right-[3px] rounded-full transition-[width,background-color] duration-150 motion-reduce:transition-none ${dragging ? 'w-2 bg-black/45' : 'w-1.5 bg-black/25 group-hover:w-2 group-hover:bg-black/45'}`}
      />
    </div>
  )
}
