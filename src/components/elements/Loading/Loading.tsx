import type { LoadingProps } from './types'

function Loading({ className = '' }: LoadingProps) {
  return (
    <div
      className={`flex items-center justify-center gap-2 py-12 ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-blue-600 [animation-delay:-0.3s]" />
      <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-blue-700 [animation-delay:-0.15s]" />
      <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-blue-500" />
      <span className="sr-only">Loading</span>
    </div>
  )
}

export default Loading