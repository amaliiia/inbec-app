import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/useAuth'
import Logo from '../components/Logo'

const input =
    'mb-3.5 w-full rounded-xl border-[1.5px] border-line bg-surface px-3.5 py-3 text-base text-ink outline-none focus:border-navy-light focus:ring-2 focus:ring-navy-light/30'

export default function Login() {
    const { session, student, loading, signIn } = useAuth()
    const location = useLocation()
    const from = (location.state as { from?: string } | null)?.from ?? '/'

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    if (!loading && (session || student)) return <Navigate to={from} replace />

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        if (!email.trim() || password.length < 6) {
            setError('Informe o e-mail e a senha (mínimo de 6 caracteres).')
            return
        }
        setBusy(true)
        setError('')
        const message = await signIn(email.trim(), password)
        if (message) setError(message)
        setBusy(false)
    }

    return (
        <div className="flex min-h-dvh flex-col justify-center bg-navy px-6 py-8 pt-[max(2rem,env(safe-area-inset-top))]">
            <div className="mx-auto w-full max-w-[400px]">
                <div className="mb-6 text-white">
                    <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white">
                        <Logo size={34} />
                    </div>
                    <h1 className="text-[30px] font-extrabold leading-none tracking-tight">INBEC</h1>
                    <p className="mt-2 text-sm leading-snug opacity-75">
                        Entre com o e-mail institucional e a senha do portal do aluno.
                    </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="rounded-[20px] bg-white p-5">
                    <label htmlFor="email" className="mb-1.5 block text-[13px] font-bold">E-mail institucional</label>
                    <input id="email" type="email" autoComplete="username" className={input}
                        value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@inbec.edu.br" />

                    <label htmlFor="password" className="mb-1.5 block text-[13px] font-bold">Senha</label>
                    <input id="password" type="password" autoComplete="current-password" className={input}
                        value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Sua senha" />

                    <p role="alert" className="mb-3 min-h-[18px] text-[13px] text-wine">{error}</p>

                    <button type="submit" disabled={busy}
                        className="w-full rounded-xl bg-wine py-3.5 font-bold text-white disabled:opacity-60">
                        {busy ? 'Entrando…' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    )
}