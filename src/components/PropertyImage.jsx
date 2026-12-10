import { useEffect, useState } from 'react'
import { HomeIcon } from './Icons'

export default function PropertyImage({ src, alt = '', eager = false, className = '' }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return (
      <div className={`property-fallback ${className}`.trim()} role="img" aria-label={alt}>
        <HomeIcon size={28} />
        <span>Haven</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  )
}
