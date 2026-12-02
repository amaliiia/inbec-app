import type { NewsCategory, Weekday } from '../types'

export interface TermRow { code: string; is_current: boolean }

export interface StudentRow {
    id: number
    user_id: string
    name: string
    enrollment: string
    course: string
    course_period: number
    shift: string
    email: string
}

export interface ClassRow { id: number; term_code: string; name: string; teacher: string; workload: number }

export interface EnrollmentRow {
    id: number
    student_id: number
    class_id: number
    absences: number
    grade1: number | null
    grade2: number | null
    grade3: number | null
}

export interface ClassSlotRow { id: number; class_id: number; weekday: Weekday; start_time: string; end_time: string }

export interface NewsRow {
    id: number
    title: string
    category: NewsCategory
    summary: string
    published_at: string
    art: number
    image_path: string | null
}

export interface DiaryEntryRow {
    id: number
    class_id: number
    entry_date: string
    content: string
    created_at: string
}

export interface MaterialRow {
    id: number
    class_id: number
    kind: 'plano' | 'aula'
    title: string
    subtitle: string
    ext: string
    file_path: string | null
    created_at: string
}

export interface AssignmentRow {
    id: number
    class_id: number
    title: string
    due_at: string
    file_name: string | null
    file_path: string | null
}

export interface SubmissionRow {
    id: number
    assignment_id: number
    student_id: number
    file_name: string
    file_path: string
    submitted_at: string
}

export interface MetaRow { key: string; value: string }