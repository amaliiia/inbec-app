import { useLiveQuery } from 'dexie-react-hooks'
import type { Assignment, Material, News, Subject, Weekday } from '../types'
import { db } from './db'

const monthShort = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

const shortDate = (d: Date) => `${d.getDate()} ${monthShort[d.getMonth()]}`
const hhmm = (d: Date) => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

// '2026-11-25' -> 'Hoje' | 'Ontem' | '12 nov'
function relativeDay(iso: string) {
    const [y, m, d] = iso.split('-').map(Number)
    const day = new Date(y, m - 1, d)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const diff = Math.round((today.getTime() - day.getTime()) / 86_400_000)
    if (diff === 0) return 'Hoje'
    if (diff === 1) return 'Ontem'
    return `${d} ${monthShort[m - 1]}`
}

/* ---------- Início ---------- */

export function useNews(): News[] | undefined {
    return useLiveQuery(async () => {
        const rows = await db.news.orderBy('published_at').reverse().toArray()
        return rows.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            date: relativeDay(r.published_at),
            summary: r.summary,
            art: r.art,
        }))
    })
}

/* ---------- Horários ---------- */

export interface SlotView {
    id: number
    start: string
    end: string
    subject: string
    teacher: string
}

export function useSchedule(): Record<Weekday, SlotView[]> | undefined {
    return useLiveQuery(async () => {
        const [slots, classes] = await Promise.all([db.class_slots.toArray(), db.classes.toArray()])
        const byId = new Map(classes.map((c) => [c.id, c]))
        const result: Record<Weekday, SlotView[]> = { Seg: [], Ter: [], Qua: [], Qui: [], Sex: [] }
        slots.sort((a, b) => a.start_time.localeCompare(b.start_time))
        for (const s of slots) {
            const c = byId.get(s.class_id)
            result[s.weekday].push({
                id: s.id,
                start: s.start_time.slice(0, 5),
                end: s.end_time.slice(0, 5),
                subject: c?.name ?? 'Disciplina',
                teacher: c?.teacher ?? '',
            })
        }
        return result
    })
}

/* ---------- Agenda ---------- */

export interface DiaryItem {
    id: number
    date: string // '2026-11-25'
    subject: string
    teacher: string
    content: string
}

export function useDiary(): DiaryItem[] | undefined {
    return useLiveQuery(async () => {
        const [rows, classes] = await Promise.all([
            db.diary_entries.orderBy('entry_date').reverse().toArray(),
            db.classes.toArray(),
        ])
        const byId = new Map(classes.map((c) => [c.id, c]))
        return rows.map((r) => ({
            id: r.id,
            date: r.entry_date,
            subject: byId.get(r.class_id)?.name ?? 'Disciplina',
            teacher: byId.get(r.class_id)?.teacher ?? '',
            content: r.content,
        }))
    })
}

/* ---------- Semestres, notas e faltas (usados na Parte 2b) ---------- */

export function useTerms() {
    return useLiveQuery(async () => {
        const terms = await db.terms.toArray()
        const codes = terms.map((t) => t.code).sort().reverse()
        const current = terms.find((t) => t.is_current)?.code ?? codes[0] ?? ''
        return { codes, current }
    })
}

export function useSubjects(term: string): Subject[] | undefined {
    return useLiveQuery(async () => {
        const [classes, enrollments] = await Promise.all([
            db.classes.where('term_code').equals(term).toArray(),
            db.enrollments.toArray(),
        ])
        const byClass = new Map(enrollments.map((e) => [e.class_id, e]))
        return classes.flatMap((c) => {
            const e = byClass.get(c.id)
            if (!e) return []
            return [{
                id: c.id,
                name: c.name,
                teacher: c.teacher,
                workload: c.workload,
                absences: e.absences,
                grades: [e.grade1, e.grade2, e.grade3],
            }]
        })
    }, [term])
}

/* ---------- Materiais (usados na Parte 2b) ---------- */

export function usePlans(term: string): Material[] | undefined {
    return useLiveQuery(async () => {
        const [plans, classes] = await Promise.all([
            db.materials.where('kind').equals('plano').toArray(),
            db.classes.where('term_code').equals(term).toArray(),
        ])
        const byId = new Map(classes.map((c) => [c.id, c]))
        return plans.flatMap((p) => {
            const c = byId.get(p.class_id)
            return c ? [{ id: p.id, title: c.name, subtitle: `${p.title} · ${c.teacher}`, ext: p.ext, filePath: p.file_path }] : []
        })
    }, [term])
}

export function useLessons(classId: number | undefined): Material[] | undefined {
    return useLiveQuery(async () => {
        if (classId === undefined) return []
        const rows = await db.materials.where('class_id').equals(classId).toArray()
        return rows
            .filter((m) => m.kind === 'aula')
            .map((m) => ({ id: m.id, title: m.title, subtitle: m.subtitle, ext: m.ext, filePath: m.file_path }))
    }, [classId])
}

export function useAssignments(classId: number | undefined): Assignment[] | undefined {
    return useLiveQuery(async () => {
        if (classId === undefined) return []
        const [rows, subs] = await Promise.all([
            db.assignments.where('class_id').equals(classId).toArray(),
            db.submissions.toArray(),
        ])
        const byAssignment = new Map(subs.map((s) => [s.assignment_id, s]))
        return rows.map((a) => {
            const s = byAssignment.get(a.id)
            const due = new Date(a.due_at)
            return {
                id: a.id,
                title: a.title,
                due: s
                    ? `Entregue em ${shortDate(new Date(s.submitted_at))}`
                    : `Prazo: ${shortDate(due)}, ${hhmm(due)}`,
                file: a.file_name ?? '',
                filePath: a.file_path,
                submitted: s?.file_name,
            }
        })
    }, [classId])
}

export function useLastSync(): Date | null | undefined {
    return useLiveQuery(async () => {
        const m = await db.meta.get('lastSync')
        return m ? new Date(m.value) : null
    })
}