import { NavLink } from 'react-router'
import { Icon, type IconName } from './Icon'

const items: { to: string; label: string; icon: IconName }[] = [
    { to: '/', label: 'Início', icon: 'home' },
    { to: '/horarios', label: 'Horários', icon: 'clock' },
    { to: '/agenda', label: 'Agenda', icon: 'cal' },
    { to: '/desempenho', label: 'Desempenho', icon: 'chart' },
    { to: '/materiais', label: 'Materiais', icon: 'folder' },
]

export default function BottomNav() {
    return (
        <nav className="flex border-t border-line bg-white px-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5"
            aria-label="Navegação principal">
            {items.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}
                    className={({ isActive }) =>
                        `flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] ${isActive ? 'font-bold text-wine' : 'font-medium text-muted'
                        }`}>
                    {({ isActive }) => (
                        <>
                            <span className={`h-[3px] w-5 rounded-full ${isActive ? 'bg-wine' : 'bg-transparent'}`} />
                            <Icon name={item.icon} className="h-[22px] w-[22px]" />
                            {item.label}
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    )
}