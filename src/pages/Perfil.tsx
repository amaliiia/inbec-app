import { Card } from '../components/ui'
import { student } from '../data/mock'
import { initials } from '../lib/academic'

export default function Perfil() {
    const rows = [
        ['Matrícula', student.enrollment],
        ['Curso', student.course],
        ['Semestre', student.semester],
        ['Turno', student.shift],
        ['E-mail', student.email],
    ]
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
        </>
    )
}