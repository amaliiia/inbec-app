import { Link, Outlet } from 'react-router'
import BottomNav from './BottomNav'
import { initials } from '../lib/academic'
import { useAuth } from '../auth/useAuth'
import Logo from './Logo'
import { useSync } from '../db/useSync'

export default function AppLayout() {
    const { student } = useAuth()
    useSync()
    const name = student?.name ?? ''
    return (
        <div className="flex h-dvh justify-center bg-surface">
            <div className="relative flex h-full w-full max-w-[440px] flex-col bg-surface sm:my-auto sm:h-[min(900px,100%)] sm:overflow-hidden sm:rounded-[28px] sm:border sm:border-line">
                <header className="relative flex items-center gap-3 bg-navy px-[18px] pb-5 pt-[max(1rem,env(safe-area-inset-top))] text-white after:absolute after:bottom-0 after:left-0 after:h-1 after:w-16 after:bg-wine-light">
                    <div className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-white">
                        <Logo/>
                    </div>
                    <div className="leading-tight">
                        <h1 className="text-[17px] font-extrabold tracking-tight">INBEC</h1>
                        <p className="text-xs opacity-70">Olá, {name.split(' ')[0]}</p>
                    </div>
                    <Link to="/perfil" aria-label="Abrir perfil"
                        className="ml-auto grid h-10 w-10 place-items-center rounded-full border-2 border-white/35 bg-wine text-sm font-bold">
                        {initials(name)}
                    </Link>
                </header>

                <main className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </main>

                <BottomNav />
            </div >
        </div >
    )
}