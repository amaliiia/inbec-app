import { useState } from 'react'
import { PageTitle } from '../components/ui'
import { useSchedule, useTerms } from '../db/queries'
import type { Weekday } from '../types'

const weekDays: Weekday[] = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']

export default function Horarios() {
    const [day, setDay] = useState<Weekday>('Seg')
    const schedule = useSchedule()
    const terms = useTerms()

    return (
        <>
            <PageTitle>Horários {terms?.current}</PageTitle>

            <div className="mb-3.5 flex gap-1.5">
                {weekDays.map((d) => {
                    const on = d === day
                    return (
                        <button
                            key={d}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setDay(d)}
                            className={`flex-1 rounded-xl border py-2.5 text-sm font-bold ${on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink'
                                }`}
                        >
                            {d}
                        </button>
                    )
                })}
            </div>

            {schedule && schedule[day].length === 0 && (
                <p className="text-sm text-muted">Sem aulas neste dia.</p>
            )}

            <div className="space-y-3">
                {schedule?.[day].map((s) => (
                    <div key={s.id} className="flex overflow-hidden rounded-[14px] border border-line bg-white">
                        <div className="w-[62px] flex-none bg-navy py-3 text-center text-[15px] font-extrabold leading-snug text-white">
                            {s.start}
                            <span className="block text-[11px] font-normal opacity-70">até {s.end}</span>
                        </div>
                        <div className="p-3">
                            <b className="text-[15px]">{s.subject}</b>
                            <p className="mt-0.5 text-[13px] text-muted">{s.teacher}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}