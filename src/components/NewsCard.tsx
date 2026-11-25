import { useId } from 'react'
import type { News } from '../types'
import { Pill } from './ui'

const palettes = [['#0B1F3A', '#16325C'], ['#8C1C2E', '#0B1F3A'], ['#16325C', '#8C1C2E'], ['#0B1F3A', '#8C1C2E']]

function Shapes({ k }: { k: number }) {
    switch (k % 4) {
        case 0: return <><circle cx="270" cy="40" r="60" fill="#fff" opacity=".12" /><rect x="40" y="70" width="90" height="60" rx="8" fill="#fff" opacity=".18" /><path d="M60 100h50M60 85h30" stroke="#fff" strokeWidth="5" opacity=".8" strokeLinecap="round" /></>
        case 1: return <><rect x="190" y="30" width="26" height="100" fill="#fff" opacity=".2" /><rect x="226" y="50" width="26" height="80" fill="#fff" opacity=".3" /><rect x="262" y="20" width="26" height="110" fill="#fff" opacity=".15" /><circle cx="70" cy="60" r="30" fill="#fff" opacity=".15" /></>
        case 2: return <><path d="M40 110L100 50l50 40 60-60 70 70" fill="none" stroke="#fff" strokeWidth="8" opacity=".7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="210" cy="30" r="12" fill="#fff" opacity=".85" /></>
        default: return <><rect x="60" y="30" width="110" height="100" rx="10" fill="#fff" opacity=".2" /><path d="M80 60h70M80 80h70M80 100h40" stroke="#fff" strokeWidth="6" opacity=".7" strokeLinecap="round" /><circle cx="250" cy="90" r="34" fill="#fff" opacity=".15" /></>
    }
}

function NewsArt({ art }: { art: number }) {
    const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '') // id único por card
    const [a, b] = palettes[art % 4]
    return (
        <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} />
                </linearGradient>
            </defs>
            <rect width="320" height="160" fill={`url(#${id})`} />
            <Shapes k={art} />
        </svg>
    )
}

export default function NewsCard({ item, featured }: { item: News; featured?: boolean }) {
    return (
        <article className="overflow-hidden rounded-[14px] border border-line bg-white">
            <div className={`relative ${featured ? 'h-[170px]' : 'h-[130px]'}`}>
                <NewsArt art={item.art} />
                {featured && (
                    <span className="absolute left-0 top-3.5 rounded-r-lg bg-wine px-3 py-1 text-xs font-bold text-white">Destaque</span>
                )}
            </div>
            <div className="p-3.5">
                <Pill tone="wine">{item.category}</Pill>
                <h3 className={`my-2 font-bold leading-tight tracking-tight ${featured ? 'text-[19px]' : 'text-base'}`}>{item.title}</h3>
                <p className="text-[13px] leading-snug text-muted">{item.summary}</p>
                <p className="mt-2 text-xs text-muted">{item.date}</p>
            </div>
        </article>
    )
}