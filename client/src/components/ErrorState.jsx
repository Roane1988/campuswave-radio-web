import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function ErrorState({
  message = 'We could not reach the studio just now.',
  onRetry,
}) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-500">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-blue-950">Signal lost</p>
        <p className="mt-1 max-w-md text-sm text-slate-500">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-full bg-blue-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  )
}
