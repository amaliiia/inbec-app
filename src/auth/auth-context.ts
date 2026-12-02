import { createContext } from 'react'
import type { Session } from '@supabase/supabase-js'
import type { Student } from '../types'

export interface AuthState {
    session: Session | null
    student: Student | null
    loading: boolean
    signIn: (email: string, password: string) => Promise<string | null>
    signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)