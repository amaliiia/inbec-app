export const average = (grades: (number | null)[]) => {
    const v = grades.filter((g): g is number => g !== null)
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0
}

export function gradeStatus(avg: number) {
    if (avg >= 7) return { tone: 'ok' as const, label: 'Aprovado' }
    if (avg >= 5) return { tone: 'warn' as const, label: 'Em recuperação' }
    return { tone: 'wine' as const, label: 'Atenção' }
}

// Limite de faltas: 25% da carga horária
export const absenceLimit = (workload: number) => Math.floor(workload * 0.25)

export const initials = (name: string) => {
    const p = name.trim().split(/\s+/)
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase()
}