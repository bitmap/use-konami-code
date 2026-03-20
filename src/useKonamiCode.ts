import { useEffect, useCallback, useRef } from 'react'

const DEFAULT_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
  'Enter',
]

export function useKonamiCode(
  callback: () => void,
  sequence: string[] = DEFAULT_SEQUENCE
): void {
  const buffer = useRef<string[]>([])
  const sequenceRef = useRef(sequence)
  sequenceRef.current = sequence

  const keySequence = useCallback((event: KeyboardEvent) => {
    if (event.defaultPrevented) return

    const seq = sequenceRef.current
    if (event.key === seq[buffer.current.length]) {
      buffer.current = [...buffer.current, event.key]
    } else {
      buffer.current = []
    }

    if (buffer.current.length === seq.length) {
      callback()
      buffer.current = []
    }
  }, [callback])

  useEffect(() => {
    document.addEventListener('keydown', keySequence)
    return () => document.removeEventListener('keydown', keySequence)
  }, [keySequence])
}
