import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { clearLocalData, db } from '../db/db'
import type { StudentRow } from '../db/rows'
import { supabase } from '../lib/supabase'
import type { Student } from '../types'
import { AuthContext } from './auth-context'

const toStudent = (r: StudentRow): Student => ({
    id: r.id,
    name: r.name,
    enrollment: r.enrollment,
    course: r.course,
    coursePeriod: r.course_period,
    shift: r.shift,
    email: r.email,
})

// Com sessão: busca o aluno no servidor e guarda uma cópia no aparelho
async function loadStudentOnline(userId: string): Promise<Student | null> {
    const { data, error } = await supabase.from('students').select('*').maybeSingle()
    const cached = await db.students.toCollection().first()

    if (error) {
        // sem rede: usa a cópia local, mas só se for do mesmo usuário
        return cached && cached.user_id === userId ? toStudent(cached) : null
    }
    if (!data) return null // logado, mas sem vínculo com um aluno

    const row = data as StudentRow
    if (cached && cached.user_id !== row.user_id) await clearLocalData() // outro aluno no aparelho
    await db.students.clear()
    await db.students.put(row)
    return toStudent(row)
}

// Sem sessão: só vale se estiver offline e houver cópia local
async function loadStudentOffline(): Promise<Student | null> {
    if (navigator.onLine) return null
    const cached = await db.students.toCollection().first()
    return cached ? toStudent(cached) : null
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [session, setSession] = useState<Session | null>(null)
    const [student, setStudent] = useState<Student | null>(null)
    const [loading, setLoading] = useState(true)
    const hasStudent = useRef(false)

    useEffect(() => {
        let active = true

        async function sync(next: Session | null) {
            // só mostra "Carregando" se ainda não sabemos quem é o aluno
            if (!hasStudent.current) setLoading(true)
            setSession(next)
            const s = next ? await loadStudentOnline(next.user.id) : await loadStudentOffline()
            if (!active) return
            hasStudent.current = s !== null
            setStudent(s)
            setLoading(false)
        }

        supabase.auth.getSession().then(({ data }) => sync(data.session))

        const { data } = supabase.auth.onAuthStateChange((event, next) => {
            if (event === 'TOKEN_REFRESHED') {
                setSession(next) // renovação silenciosa
                return
            }
            // adiado de propósito: não se deve chamar o Supabase dentro deste callback
            setTimeout(() => void sync(next), 0)
        })

        // a internet voltou: tenta recuperar a sessão
        const onOnline = () => {
            supabase.auth.getSession().then(({ data: d }) => {
                if (d.session) void sync(d.session)
            })
        }
        window.addEventListener('online', onOnline)

        return () => {
            active = false
            data.subscription.unsubscribe()
            window.removeEventListener('online', onOnline)
        }
    }, [])

    const signIn = async (email: string, password: string) => {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? 'E-mail ou senha incorretos.' : null
    }

    const signOut = async () => {
        await clearLocalData() // apaga a cópia local de quem saiu
        hasStudent.current = false
        setSession(null)
        setStudent(null)
        await supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ session, student, loading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}