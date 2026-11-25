import { Link, Outlet } from 'react-router'
import BottomNav from './BottomNav'
import { student } from '../data/mock'
import { initials } from '../lib/academic'

export default function AppLayout() {
    return (
        <div className="flex h-dvh justify-center bg-surface">
            <div className="relative flex h-full w-full max-w-[440px] flex-col bg-surface sm:my-auto sm:h-[min(900px,100%)] sm:overflow-hidden sm:rounded-[28px] sm:border sm:border-line">
                <header className="relative flex items-center gap-3 bg-navy px-[18px] pb-5 pt-[max(1rem,env(safe-area-inset-top))] text-white after:absolute after:bottom-0 after:left-0 after:h-1 after:w-16 after:bg-wine-light">
                    <div className="grid h-[38px] w-[38px] place-items-center rounded-[10px] bg-white">
                        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M6 11.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5l-6 3z" fill="#16325C" />
                            <path d="M12 4l10 5-10 5L2 9z" fill="#0B1F3A" />
                            <path d="M21 9.5V15" stroke="#8C1C2E" strokeWidth="1.8" strokeLinecap="round" />
                            <circle cx="21" cy="16.2" r="1.3" fill="#8C1C2E" />
                        </svg>
                    </div>
                    <div className="leading-tight">
                        <h1 className="text-[17px] font-extrabold tracking-tight">INBEC</h1>
                        <p className="text-xs opacity-70">Olá, {student.name.split(' ')[0]}</p>
                    </div>
                    <Link to="/perfil" aria-label="Abrir perfil"
                        className="ml-auto grid h-10 w-10 place-items-center rounded-full border-2 border-white/35 bg-wine text-sm font-bold">
                        {initials(student.name)}
                    </Link>
                </header>

                <main className="flex-1 overflow-y-auto p-4">
                    <Outlet />
                </main>

                <BottomNav />
            </div>
        </div>
    )
}