import { useState } from 'react'

// A tiny, intentionally fragile component used on the About page to
// demonstrate the ErrorBoundary in src/components/ErrorBoundary.jsx.
// Clicking past 3 throws — the surrounding ErrorBoundary catches it
// and shows a fallback UI with a reset button.
export default function BuggyCounter() {
  const [count, setCount] = useState(0)

  if (count >= 3) {
    throw new Error('Counter exceeded 3 (this is intentional!)')
  }

  return (
    <div className="buggy-demo">
      <p>
        Click count: <strong>{count}</strong>
      </p>
      <button type="button" className="btn btn-ghost" onClick={() => setCount((c) => c + 1)}>
        Click me (breaks at 3)
      </button>
    </div>
  )
}
