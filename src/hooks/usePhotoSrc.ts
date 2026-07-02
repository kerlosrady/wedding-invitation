import { useState, useCallback } from 'react'

export function usePhotoSrc(primary: string, fallback: string) {
  const [src, setSrc] = useState(primary)

  const onError = useCallback(() => {
    setSrc((current) => (current === fallback ? current : fallback))
  }, [fallback])

  return { src, onError }
}
