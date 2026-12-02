import { db } from '../db/db'
import type { SubmissionRow } from '../db/rows'
import { supabase } from './supabase'

export const MAX_UPLOAD_MB = 10

// Remove acentos e caracteres que o Storage não aceita em nomes de arquivo
function safeName(name: string) {
    return name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9._-]/g, '_')
}

// Baixa um arquivo da turma. Devolve uma mensagem de erro, ou null se deu certo.
export async function openCourseFile(path: string, fileName: string): Promise<string | null> {
    if (!navigator.onLine) return 'Sem conexão. Conecte-se para baixar o arquivo.'

    const { data, error } = await supabase.storage
        .from('course-files')
        .createSignedUrl(path, 60, { download: fileName })
    if (error || !data) return 'Não foi possível baixar o arquivo.'

    const a = document.createElement('a')
    a.href = data.signedUrl
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
    return null
}

// Envia a atividade do aluno. Devolve uma mensagem de erro, ou null se deu certo.
export async function uploadSubmission(
    file: File,
    assignmentId: number,
    studentId: number,
): Promise<string | null> {
    if (!navigator.onLine) return 'Sem conexão. Conecte-se para enviar a atividade.'
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) return `O arquivo passa de ${MAX_UPLOAD_MB} MB.`

    const { data: auth } = await supabase.auth.getSession()
    const uid = auth.session?.user.id
    if (!uid) return 'Sessão expirada. Entre novamente.'

    // 1) Envia o arquivo: {id do usuário}/{id da atividade}/{nome}
    const path = `${uid}/${assignmentId}/${safeName(file.name)}`
    const up = await supabase.storage
        .from('submissions')
        .upload(path, file, { upsert: true, contentType: file.type || undefined })
    if (up.error) return 'Não foi possível enviar. Confira o tipo e o tamanho (até 10 MB).'

    // 2) Registra o envio na tabela submissions (um por aluno e atividade)
    const { data, error } = await supabase
        .from('submissions')
        .upsert(
            {
                assignment_id: assignmentId,
                student_id: studentId,
                file_name: file.name,
                file_path: path,
                submitted_at: new Date().toISOString(),
            },
            { onConflict: 'assignment_id,student_id' },
        )
        .select()
        .single()
    if (error || !data) return 'O arquivo foi enviado, mas o registro falhou. Tente de novo.'

    // 3) Atualiza a cópia local, e a tela mostra "Enviado" na hora
    await db.submissions.put(data as SubmissionRow)
    return null
}