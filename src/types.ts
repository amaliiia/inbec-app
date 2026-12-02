export type NewsCategory = 'Curso' | 'Eventos' | 'Avisos'

export interface News {
    id: number
    title: string
    category: NewsCategory
    date: string
    summary: string
    art: number // qual ilustração usar
}

export interface Subject {
    id: number
    name: string
    teacher: string
    workload: number          // carga horária em horas
    absences: number
    grades: (number | null)[] // null = nota ainda não lançada
}

export type Weekday = 'Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex'

export interface Material {
    id: number
    title: string
    subtitle: string
    ext: string // PDF, PPT, MP4...
}

export interface Assignment {
    id: number
    title: string
    due: string
    file: string       // enunciado do professor
    submitted?: string // nome do arquivo que o aluno enviou
}

export interface Student {
    id: number
    name: string
    enrollment: string
    course: string
    coursePeriod: number
    shift: string
    email: string
}

export interface Material {
    id: number
    title: string
    subtitle: string
    ext: string
    filePath: string | null
}

export interface Assignment {
    id: number
    title: string
    due: string
    file: string
    filePath: string | null
    submitted?: string
}