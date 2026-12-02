import { useState } from 'react'
import { useAuth } from '../auth/useAuth'
import DownloadButton from '../components/DownloadButton'
import FileRow from '../components/FileRow'
import { Icon } from '../components/Icon'
import { Card, Chips, PageTitle, Pill, Segmented } from '../components/ui'
import { useAssignments, useLessons, usePlans, useSubjects, useTerms } from '../db/queries'
import { uploadSubmission } from '../lib/files'

const tabs = ['plano', 'aula', 'ativ'] as const
type Tab = (typeof tabs)[number]
const tabLabel: Record<Tab, string> = { plano: 'Planos', aula: 'Aulas', ativ: 'Atividades' }

const accepted = '.pdf,.zip,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.txt'

export default function Materiais() {
    const { student } = useAuth()
    const terms = useTerms()
    const term = terms?.current ?? ''
    const subjects = useSubjects(term)
    const plans = usePlans(term)

    const [tab, setTab] = useState<Tab>('aula')
    const [subjectName, setSubjectName] = useState<string | null>(null)
    const [busyId, setBusyId] = useState<number | null>(null)
    const [notes, setNotes] = useState<Record<number, string>>({})

    const subject = subjects?.find((s) => s.name === subjectName) ?? subjects?.[0]
    const lessons = useLessons(subject?.id)
    const assignments = useAssignments(subject?.id)

    if (!subjects) return <PageTitle>Materiais</PageTitle>

    if (!subject) {
        return (
            <>
                <PageTitle>Materiais</PageTitle>
                <Card>
                    <p className="text-sm text-muted">
                        Ainda não há materiais no aparelho. Conecte-se à internet para carregar.
                    </p>
                </Card>
            </>
        )
    }

    async function handleFile(assignmentId: number, file: File | undefined) {
        if (!file || !student) return
        setBusyId(assignmentId)
        setNotes((prev) => ({ ...prev, [assignmentId]: '' }))
        const error = await uploadSubmission(file, assignmentId, student.id)
        setBusyId(null)
        if (error) setNotes((prev) => ({ ...prev, [assignmentId]: error }))
    }

    return (
        <>
            <PageTitle>Materiais</PageTitle>
            <Segmented label="Tipo de material" options={tabs} value={tab} onChange={setTab} format={(t) => tabLabel[t]} />
            {tab !== 'plano' && (
                <Chips
                    label="Disciplina"
                    options={subjects.map((s) => s.name)}
                    value={subject.name}
                    onChange={setSubjectName}
                />
            )}

            <div className="space-y-3">
                {tab === 'plano' &&
                    plans?.map((p) => (
                        <FileRow key={p.id} ext={p.ext} accent title={p.title} subtitle={p.subtitle} filePath={p.filePath} />
                    ))}

                {tab === 'aula' &&
                    lessons?.map((m) => (
                        <FileRow
                            key={m.id}
                            ext={m.ext}
                            accent={m.ext === 'PDF'}
                            title={m.title}
                            subtitle={m.subtitle}
                            filePath={m.filePath}
                        />
                    ))}

                {tab === 'ativ' &&
                    assignments?.map((a) => {
                        const sending = busyId === a.id
                        return (
                            <Card key={a.id}>
                                <div className="flex items-center gap-3">
                                    <div className="grid h-[46px] w-[42px] flex-none place-items-end justify-items-center rounded-lg bg-wine pb-1.5 text-[10px] font-extrabold text-white">
                                        PDF
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <b className="block text-[15px]">{a.title}</b>
                                        <p className="text-[13px] text-muted">{a.due}</p>
                                    </div>
                                    <DownloadButton path={a.filePath} fileName={a.file || `${a.title}.pdf`} label={`Baixar enunciado de ${a.title}`} />
                                </div>

                                <div className="mt-3 rounded-xl border-[1.5px] border-dashed border-muted p-3.5 text-center">
                                    {a.submitted ? (
                                        <>
                                            <Pill tone="ok">Enviado</Pill>
                                            <p className="mt-1.5 break-all text-[13px] text-muted">{a.submitted}</p>
                                        </>
                                    ) : (
                                        <p className="mb-2.5 text-[13px] text-muted">Nenhum arquivo enviado</p>
                                    )}

                                    <label
                                        className={`mt-2.5 inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-wine-light ${a.submitted ? 'border-[1.5px] border-navy text-navy' : 'bg-wine text-white'
                                            } ${sending ? 'opacity-60' : ''}`}
                                    >
                                        <Icon name="up" className="h-[18px] w-[18px]" />
                                        {sending ? 'Enviando…' : a.submitted ? 'Reenviar' : 'Enviar atividade'}
                                        <input
                                            type="file"
                                            accept={accepted}
                                            disabled={sending}
                                            className="sr-only"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0]
                                                e.target.value = ''
                                                void handleFile(a.id, file)
                                            }}
                                        />
                                    </label>

                                    <p role="alert" className="mt-2 min-h-[18px] text-[13px] text-wine">{notes[a.id]}</p>
                                </div>
                            </Card>
                        )
                    })}
            </div>
        </>
    )
}