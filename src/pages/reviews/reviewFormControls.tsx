import { Check } from 'lucide-react'

// ─── Single choice — radio-style buttons, one answer only ──────────────────

export function SingleChoice({ question, options, value, onChange }: {
  question: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-gray-800">{question}</p>
      <div className="flex flex-col gap-1.5">
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors flex items-center gap-2.5 ${
              value === opt ? 'bg-[#1a3a6b] border-[#1a3a6b] text-white' : 'bg-white border-gray-200 text-gray-700'
            }`}
          >
            <span className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${value === opt ? 'border-white' : 'border-gray-300'}`}>
              {value === opt && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
            </span>
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Multi choice — checkbox-style buttons, several answers allowed ─────────
// exclusiveOptions: picking one of these clears everything else, and picking
// anything else clears these (e.g. "No difficulties" vs real difficulties).

export function MultiChoice({ question, options, value, onChange, exclusiveOptions = [] }: {
  question: string
  options: string[]
  value: string[]
  onChange: (v: string[]) => void
  exclusiveOptions?: string[]
}) {
  function toggle(opt: string) {
    const isExclusive = exclusiveOptions.includes(opt)
    if (value.includes(opt)) {
      onChange(value.filter(v => v !== opt))
      return
    }
    if (isExclusive) {
      onChange([opt])
    } else {
      onChange([...value.filter(v => !exclusiveOptions.includes(v)), opt])
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-gray-800">{question}</p>
      <p className="text-xs text-gray-400 -mt-1">Select all that apply</p>
      <div className="flex flex-col gap-1.5">
        {options.map(opt => {
          const selected = value.includes(opt)
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition-colors flex items-center gap-2.5 ${
                selected ? 'bg-[#1a3a6b] border-[#1a3a6b] text-white' : 'bg-white border-gray-200 text-gray-700'
              }`}
            >
              <span className={`w-4 h-4 rounded-md border-2 shrink-0 flex items-center justify-center ${selected ? 'border-white bg-white' : 'border-gray-300'}`}>
                {selected && <Check size={11} className="text-[#1a3a6b]" strokeWidth={3} />}
              </span>
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─── Confidence scale — a grid of items, each with the same 5-point scale ───

const SCALE_OPTIONS = ['Very confident', 'Generally confident', 'Need further guidance', 'Not confident', 'Not applicable']
const SCALE_SHORT: Record<string, string> = {
  'Very confident': 'Very',
  'Generally confident': 'Generally',
  'Need further guidance': 'Need guidance',
  'Not confident': 'Not confident',
  'Not applicable': 'N/A',
}

export function ConfidenceScale({ question, items, value, onChange }: {
  question: string
  items: string[]
  value: Record<string, string>
  onChange: (v: Record<string, string>) => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold text-gray-800">{question}</p>
      <div className="flex flex-col gap-3">
        {items.map(item => (
          <div key={item} className="bg-white border border-gray-200 rounded-xl p-3">
            <p className="text-xs font-semibold text-gray-700 mb-2">{item}</p>
            <div className="flex flex-wrap gap-1.5">
              {SCALE_OPTIONS.map(opt => {
                const selected = value[item] === opt
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChange({ ...value, [item]: opt })}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                      selected ? 'bg-[#1a3a6b] text-white' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {SCALE_SHORT[opt]}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Optional notes box ─────────────────────────────────────────────────────

export function NotesBox({ label = 'Comments (optional)', value, onChange, placeholder }: {
  label?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-500">{label}</label>
      <textarea
        rows={2}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20"
      />
    </div>
  )
}

// ─── Free text question (section 12) ────────────────────────────────────────

export function TextQuestion({ question, value, onChange, placeholder }: {
  question: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-sm font-semibold text-gray-800">{question}</p>
      <textarea
        rows={3}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || 'Optional'}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20"
      />
    </div>
  )
}

// ─── Section wrapper ────────────────────────────────────────────────────────

export function ReviewSection({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#f4f6f9] rounded-2xl p-4 flex flex-col gap-5">
      <div>
        <p className="font-extrabold text-[#1a3a6b] text-base">{title}</p>
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}
