import { Card, PageTitle } from '../components/ui'
import { useDiary, type DiaryItem } from '../db/queries'

// '2026-11-25' -> 'Quarta-feira, 25 de novembro'
function formatDay(iso: string) {
    const [y, m, d] = iso.split('-').map(Number)
    const text = new Date(y, m - 1, d).toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    })
    return text.charAt(0).toUpperCase() + text.slice(1)
}

export default function Agenda() {
    const entries = useDiary()

    if (!entries) return <PageTitle>Agenda</PageTitle>

    if (entries.length === 0) {
        return (
            <>
                <PageTitle>Agenda</PageTitle>
                <Card>
                    <p className="text-sm text-muted">
                        Nenhum registro ainda. Seus professores publicam aqui o que foi visto em cada aula.
                    </p>
                </Card>
            </>
        )
    }

    // Agrupa por dia (a lista já vem ordenada, do mais recente para o mais antigo)
    const days: [string, DiaryItem[]][] = []
    for (const entry of entries) {
        const last = days[days.length - 1]
        if (last && last[0] === entry.date) last[1].push(entry)
        else days.push([entry.date, [entry]])
    }

    return (
        <>
            <PageTitle>Agenda</PageTitle>
            {days.map(([date, items]) => (
                <section key={date} className="mb-5">
                    <h3 className="mb-2 border-l-4 border-wine pl-2 text-sm font-extrabold">{formatDay(date)}</h3>
                    <div className="space-y-2.5">
                        {items.map((entry) => (
                            <Card key={entry.id}>
                                <b className="text-[15px]">{entry.subject}</b>
                                <p className="text-[13px] text-muted">{entry.teacher}</p>
                                <p className="mt-2 whitespace-pre-line text-sm leading-snug">{entry.content}</p>
                            </Card>
                        ))}
                    </div>
                </section>
            ))}
        </>
    )
}