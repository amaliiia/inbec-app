import { useState } from 'react'
import { PageTitle } from '../components/ui'
import { schedule, weekDays } from '../data/mock'
import type { Weekday } from '../types'

export default function Horarios() {
    const [day, setDay] = useState<Weekday>('Seg')

    return (
        <>
            <PageTitle>Horários 2026.2</PageTitle>
            <div className="mb-3.5 flex gap-1.5">
                {weekDays.map((d) => {
                    const on = d === day
                    return (
                        <button key={d} type="button" aria-pressed={on} onClick={() => setDay(d)}
                            className={`flex-1 rounded-xl border py-2.5 text-sm font-bold ${on ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink'
                                }`}>
                            {d}
                        </button>
                    )
                })}
            </div >
            <div className="space-y-3">
                {schedule[day].map((s) => (
                    <div key={s.start + s.subject} className="flex overflow-hidden rounded-[14px] border border-line bg-white">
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