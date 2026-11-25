import { Card, PageTitle } from '../components/ui'
import { agenda } from '../data/mock'
import type { EventKind } from '../types'

const kinds: Record<EventKind, { label: string; color: string }> = {
    prazo: { label: 'Prazos', color: 'bg-wine' },
    avaliacao: { label: 'Avaliações', color: 'bg-navy-light' },
    evento: { label: 'Eventos', color: 'bg-warn' },
}

export default function Agenda() {
    return (
        <>
            <PageTitle>Agenda</PageTitle>
            <div className="mb-3 flex gap-2">
                {Object.values(kinds).map((k) => (
                    <span key={k.label} className={`rounded-full px-3.5 py-[7px] text-[13px] font-medium text-white ${k.color}`}>{k.label}</span>
                ))}
            </div>
            <div className="space-y-3">
                {agenda.map((e) => (
                    <Card key={e.id} className="flex items-start gap-3">
                        <div className="w-12 flex-none rounded-xl bg-surface py-1.5 text-center text-[11px] text-muted">
                            {e.month}
                            <b className="block text-xl leading-tight text-ink">{e.day}</b>
                        </div>
                        <div className="flex-1">
                            <b className="text-[15px]">{e.title}</b>
                            <p className="mt-0.5 text-[13px] text-muted">{e.detail}</p>
                        </div>
                        <span className={`w-1 self-stretch rounded-sm ${kinds[e.kind].color}`} />
                    </Card>
                ))}
            </div>
        </>
    )
}