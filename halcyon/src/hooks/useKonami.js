import { useEffect, useState, useRef } from 'react'

const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export function useKonami() {
  const [visible, setVisible] = useState(false)
  const pos = useRef(0)

  useEffect(() => {
    function handleKeyDown(e) {
      pos.current = e.key === sequence[pos.current] ? pos.current + 1 : 0

      if (pos.current === sequence.length) {
        pos.current = 0
        setVisible(true)
        setTimeout(() => setVisible(false), 4000)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return visible
}