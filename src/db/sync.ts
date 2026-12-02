import { supabase } from '../lib/supabase'
import { db } from './db'

// A tabela students é tratada no login (AuthProvider)
const tables = [
    'terms', 'classes', 'enrollments', 'class_slots', 'news',
    'diary_entries', 'materials', 'assignments', 'submissions',
] as const

export async function syncAll(): Promise<boolean> {
    try {
        const { data } = await supabase.auth.getSession()
        if (!data.session) return false

        // 1) Baixa tudo. Se qualquer pedido falhar, não mexe nos dados locais.
        const results = await Promise.all(tables.map((t) => supabase.from(t).select('*')))
        if (results.some((r) => r.error)) return false

        // 2) Troca os dados locais de uma vez, numa única transação
        await db.transaction('rw', db.tables, async () => {
            for (let i = 0; i < tables.length; i++) {
                const table = db.table(tables[i])
                await table.clear()
                await table.bulkPut(results[i].data ?? [])
            }
            await db.meta.put({ key: 'lastSync', value: new Date().toISOString() })
        })
        return true
    } catch {
        return false
    }
}