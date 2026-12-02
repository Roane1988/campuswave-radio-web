import { Loader2 } from 'lucide-react'

export default function LoadingState({ label = 'Loading the latest wave...' }) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-950 text-amber-400">
        <Loader2 className="h-6 w-6 animate-spin" />
      </span>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
    </div>
  )
}
