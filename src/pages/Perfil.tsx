import { useState } from 'react'
import { useAuth } from '../auth/useAuth'
import { Card } from '../components/ui'
import { useLastSync } from '../db/queries'
import { syncAll } from '../db/sync'
import { initials } from '../lib/academic'

export default function Perfil() {
    const { student, signOut } = useAuth()
    const lastSync = useLastSync()
    const [busy, setBusy] = useState(false)
    const [note, setNote] = useState('')

    if (!student) return null

    const rows = [
        ['Matrícula', student.enrollment],
        ['Curso', student.course],
        ['Semestre', `${student.coursePeriod}º`],
        ['Turno', student.shift],
        ['E-mail', student.email],
    ]

    async function refresh() {
        if (!navigator.onLine) {
            setNote('Sem conexão. Tente de novo quando a internet voltar.')
            return
        }
        setBusy(true)
        setNote('')
        const ok = await syncAll()
        setNote(ok ? 'Dados atualizados.' : 'Não foi possível atualizar agora.')
        setBusy(false)
    }

    const updatedAt = lastSync
        ? lastSync.toLocaleString('pt-BR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
        : 'ainda não sincronizado'

    return (
        <>
            <div className="rounded-[18px] bg-navy px-[18px] py-[22px] text-center text-white">
                <div className="mx-auto mb-2.5 grid h-[78px] w-[78px] place-items-center rounded-full border-[3px] border-white bg-wine text-[28px] font-extrabold">
                    {initials(student.name)}
                </div>
                <h2 className="text-xl font-bold">{student.name}</h2>
                <p className="mt-0.5 text-[13px] opacity-75">Aluna regular</p>
            </div>

            <Card className="mt-3.5 !py-1">
                {rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-line py-3 text-sm last:border-0">
                        <span className="text-muted">{k}</span>
                        <b>{v}</b>
                    </div>
                ))}
            </Card>

            <Card className="mt-3.5">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <b className="text-sm">Dados do aplicativo</b>
                        <p className="text-[13px] text-muted">Atualizados em {updatedAt}</p>
                    </div>
                    <button
                        type="button"
                        onClick={refresh}
                        disabled={busy}
                        className="flex-none rounded-xl bg-navy px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
                    >
                        {busy ? 'Atualizando…' : 'Atualizar'}
                    </button>
                </div>
                <p role="status" className="mt-2 min-h-[18px] text-[13px] text-muted">{note}</p>
            </Card>

            <button
                type="button"
                onClick={signOut}
                className="mt-4 w-full rounded-xl border-[1.5px] border-navy py-3 font-bold text-navy"
            >
                Sair
            </button>
        </>
    )
}