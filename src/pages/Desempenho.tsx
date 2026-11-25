import { useState } from 'react'
import { Card, Chips, PageTitle, Pill, Segmented } from '../components/ui'
import { absenceLimit, average, gradeStatus } from '../lib/academic'
import { currentSemester, semesters } from '../data/mock'

const semesterList = Object.keys(semesters)
const views = ['Notas', 'Faltas'] as const

export default function Desempenho() {
    const [semester, setSemester] = useState(currentSemester)
    const [view, setView] = useState<(typeof views)[number]>('Notas')
    const subjects = semesters[semester]

    const overall = subjects.reduce((sum, s) => sum + average(s.grades), 0) / subjects.length
    const totalAbsences = subjects.reduce((sum, s) => sum + s.absences, 0)

    return (
        <>
            <PageTitle>Desempenho</PageTitle>
            <Chips label="Semestre" options={semesterList} value={semester} onChange={setSemester}
                format={(s) => (s === currentSemester ? `${s} (atual)` : s)} />
            <Segmented label="Exibir" options={views} value={view} onChange={setView} />

            {view === 'Notas' ? (
                <>
                    <p className="mb-2.5 px-0.5 text-[13px] text-muted">
                        Média geral do semestre: <b className="text-ink">{overall.toFixed(1)}</b>
                    </p>
                    <div className="space-y-3">
                        {subjects.map((s) => {
                            const avg = average(s.grades)
                            const st = gradeStatus(avg)
                            return (
                                <Card key={s.id}>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <b>{s.name}</b>
                                            <p className="text-[13px] text-muted">{s.teacher}</p>
                                        </div>
                                        <div className="text-[26px] font-extrabold tracking-tight">{avg.toFixed(1)}</div>
                                    </div>
                                    <div className="mt-2.5 flex gap-2">
                                        {s.grades.map((g, i) => (
                                            <div key={i} className="flex-1 rounded-[10px] bg-surface p-2 text-center text-[11px] text-muted">
                                                N{i + 1}
                                                <b className="block text-[15px] text-ink">{g === null ? '–' : g.toFixed(1)}</b>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-2.5"><Pill tone={st.tone}>{st.label}</Pill></p>
                                </Card>
                            )
                        })}
                    </div>
                </>
            ) : (
                <>
                    <p className="mb-2.5 px-0.5 text-[13px] text-muted">
                        Total de faltas no semestre: <b className="text-ink">{totalAbsences}</b>
                    </p>
                    <div className="space-y-3">
                        {subjects.map((s) => {
                            const limit = absenceLimit(s.workload)
                            const pct = Math.min(100, (s.absences / limit) * 100)
                            const tone = pct >= 85 ? 'wine' : pct >= 60 ? 'warn' : 'ok'
                            const bar = { wine: 'bg-wine-light', warn: 'bg-warn', ok: 'bg-navy-light' }[tone]
                            return (
                                <Card key={s.id}>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <b>{s.name}</b>
                                            <p className="text-[13px] text-muted">Carga horária: {s.workload}h</p>
                                        </div>
                                        <Pill tone={tone}>{s.absences} de {limit} faltas</Pill>
                                    </div>
                                    <div className="my-2.5 h-2 overflow-hidden rounded-full bg-line">
                                        <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
                                    </div>
                                    <p className="text-[13px] text-muted">
                                        Limite de 25% da carga horária.{' '}
                                        {s.absences <= limit ? `Restam ${limit - s.absences} faltas.` : 'Limite excedido.'}
                                    </p>
                                </Card>
                            )
                        })}
                    </div>
                </>
            )}
        </>
    )
}