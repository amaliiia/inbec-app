import { useState } from 'react'
import FileRow from '../components/FileRow'
import { Icon } from '../components/Icon'
import { Card, Chips, PageTitle, Pill, Segmented } from '../components/ui'
import { assignments, currentSemester, lessons, semesters } from '../data/mock'

const tabs = ['plano', 'aula', 'ativ'] as const
type Tab = (typeof tabs)[number]
const tabLabel: Record<Tab, string> = { plano: 'Planos', aula: 'Aulas', ativ: 'Atividades' }

const subjects = semesters[currentSemester]
const initialSent = Object.fromEntries(
    Object.values(assignments).flat().filter((a) => a.submitted).map((a) => [a.id, a.submitted as string]),
)

export default function Materiais() {
    const [tab, setTab] = useState<Tab>('aula')
    const [subjectName, setSubjectName] = useState(subjects[0].name)
    const [sent, setSent] = useState<Record<number, string>>(initialSent)
    const subject = subjects.find((s) => s.name === subjectName)!

    return (
        <>
            <PageTitle>Materiais</PageTitle>
            <Segmented label="Tipo de material" options={tabs} value={tab} onChange={setTab} format={(t) => tabLabel[t]} />
            {tab !== 'plano' && (
                <Chips label="Disciplina" options={subjects.map((s) => s.name)} value={subjectName} onChange={setSubjectName} />
            )}

            <div className="space-y-3">
                {tab === 'plano' &&
                    subjects.map((s) => (
                        <FileRow key={s.id} ext="PDF" accent title={s.name} subtitle={`Plano de ensino ${currentSemester} · ${s.teacher}`} />
                    ))}

                {tab === 'aula' &&
                    lessons[subject.id].map((m) => (
                        <FileRow key={m.id} ext={m.ext} accent={m.ext === 'PDF'} title={m.title} subtitle={m.subtitle} />
                    ))}

                {tab === 'ativ' &&
                    assignments[subject.id].map((a) => (
                        <Card key={a.id}>
                            <div className="flex items-center gap-3">
                                <div className="grid h-[46px] w-[42px] flex-none place-items-end justify-items-center rounded-lg bg-wine pb-1.5 text-[10px] font-extrabold text-white">PDF</div>
                                <div className="flex-1">
                                    <b className="block text-[15px]">{a.title}</b>
                                    <p className="text-[13px] text-muted">{a.due}</p>
                                </div>
                                <button type="button" aria-label={`Baixar ${a.file}`}
                                    className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-surface">
                                    <Icon name="dl" className="h-[18px] w-[18px]" />
                                </button>
                            </div>

                            <div className="mt-3 rounded-xl border-[1.5px] border-dashed border-muted p-3.5 text-center">
                                {sent[a.id] ? (
                                    <>
                                        <Pill tone="ok">Enviado</Pill>
                                        <p className="mt-1.5 text-[13px] text-muted">{sent[a.id]}</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="mb-2.5 text-[13px] text-muted">Nenhum arquivo enviado</p>
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-wine px-4 py-2.5 text-sm font-bold text-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-wine-light">
                                            <Icon name="up" className="h-[18px] w-[18px]" />
                                            Enviar atividade
                                            <input type="file" className="sr-only"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) setSent((prev) => ({ ...prev, [a.id]: file.name }))
                                                }} />
                                        </label>
                                    </>
                                )}
                            </div>
                        </Card>
                    ))}
            </div>
        </>
    )
}