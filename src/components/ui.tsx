import type { ReactNode } from 'react'

export function PageTitle({ children }: { children: ReactNode }) {
    return <h2 className="mb-3.5 text-[22px] font-extrabold tracking-tight">{children}</h2>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`rounded-[14px] border border-line bg-white p-3.5 ${className}`}>{children}</div>
}

interface PickerProps<T extends string> {
    options: readonly T[]
    value: T
    onChange: (v: T) => void
    label: string
    format?: (v: T) => string
}

// Filtros em formato de "chips" com rolagem horizontal
export function Chips<T extends string>({ options, value, onChange, label, format }: PickerProps<T>) {
    return (
        <div role="group" aria-label={label} className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {options.map((o) => (
                <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
                    className={`flex-none rounded-full border px-3.5 py-[7px] text-[13px] font-medium ${o === value ? 'border-navy bg-navy text-white' : 'border-line bg-white'
                        }`}>
                    {format ? format(o) : o}
                </button>
            ))}
        </div>
    )
}

// Alternador de 2 ou 3 opções (Notas | Faltas)
export function Segmented<T extends string>({ options, value, onChange, label, format }: PickerProps<T>) {
    return (
        <div role="group" aria-label={label} className="mb-3 flex gap-1 rounded-xl bg-line p-1">
            {options.map((o) => (
                <button key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
                    className={`flex-1 rounded-[9px] py-2 text-[13px] ${o === value ? 'bg-white font-bold text-ink shadow-sm' : 'font-medium text-muted'
                        }`}>
                    {format ? format(o) : o}
                </button>
            ))}
        </div>
    )
}

const tones = { ok: 'bg-ok/15 text-ok', warn: 'bg-warn/15 text-warn', wine: 'bg-wine/15 text-wine' }

export function Pill({ tone, children }: { tone: keyof typeof tones; children: ReactNode }) {
    return <span className={`inline-block rounded-full px-2.5 py-[3px] text-[11px] font-bold ${tones[tone]}`}>{children}</span>
}