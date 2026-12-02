import { Dexie, type EntityTable } from 'dexie'
import type {
    AssignmentRow, ClassRow, ClassSlotRow, DiaryEntryRow, EnrollmentRow,
    MaterialRow, MetaRow, NewsRow, StudentRow, SubmissionRow, TermRow,
} from './rows'

export const db = new Dexie('inbec') as Dexie & {
    terms: EntityTable<TermRow, 'code'>
    students: EntityTable<StudentRow, 'id'>
    classes: EntityTable<ClassRow, 'id'>
    enrollments: EntityTable<EnrollmentRow, 'id'>
    class_slots: EntityTable<ClassSlotRow, 'id'>
    news: EntityTable<NewsRow, 'id'>
    diary_entries: EntityTable<DiaryEntryRow, 'id'>
    materials: EntityTable<MaterialRow, 'id'>
    assignments: EntityTable<AssignmentRow, 'id'>
    submissions: EntityTable<SubmissionRow, 'id'>
    meta: EntityTable<MetaRow, 'key'>
}

// A primeira coluna é a chave primária; as demais são índices (colunas usadas em consultas)
db.version(1).stores({
    terms: 'code',
    students: 'id',
    classes: 'id, term_code',
    enrollments: 'id, student_id, class_id',
    class_slots: 'id, class_id, weekday',
    news: 'id, published_at',
    diary_entries: 'id, class_id, entry_date',
    materials: 'id, class_id, kind',
    assignments: 'id, class_id',
    submissions: 'id, assignment_id',
    meta: 'key',
})

export async function clearLocalData() {
    await Promise.all(db.tables.map((t) => t.clear()))
}