import { highlightC } from '../lib/highlight'

interface CodeBlockProps {
  code: string
  title?: string
}

export function CodeBlock({ code, title }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
      {title && (
        <div className="flex items-center gap-2 border-b border-slate-700/70 px-4 py-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </span>
          <span className="text-xs text-slate-400">{title}</span>
        </div>
      )}
      <pre className="overflow-x-auto p-4 text-sm leading-6">
        <code className="font-mono text-slate-200" dangerouslySetInnerHTML={{ __html: highlightC(code) }} />
      </pre>
    </div>
  )
}
