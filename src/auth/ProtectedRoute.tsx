import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './useAuth'

export default function ProtectedRoute() {
    const { session, student, loading, signOut } = useAuth()
    const location = useLocation()

    if (loading) {
        return (
            <div role="status" className="grid h-dvh place-items-center bg-navy text-white">
                Carregando…
            </div>
        )
    }

    if (!session && !student) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }

    if (!student) {
        return (
            <div className="grid h-dvh place-items-center bg-surface p-6 text-center">
                <div className="max-w-[340px]">
                    <h1 className="text-xl font-extrabold">Conta sem vínculo</h1>
                    <p className="mt-2 text-sm text-muted">
                        Você entrou, mas este login ainda não está ligado a um aluno. Procure a secretaria.
                    </p>
                    <button type="button" onClick={signOut}
                        className="mt-4 rounded-xl bg-wine px-5 py-2.5 font-bold text-white">
                        Sair
                    </button>
                </div>
            </div>
        )
    }

    return <Outlet />
}