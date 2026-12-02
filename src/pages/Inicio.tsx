import { useState } from 'react'
import NewsCard from '../components/NewsCard'
import { Chips } from '../components/ui'
import { useNews } from '../db/queries'
import type { NewsCategory } from '../types'

const filters = ['Todas', 'Curso', 'Eventos', 'Avisos'] as const
type Filter = 'Todas' | NewsCategory

export default function Inicio() {
    const [filter, setFilter] = useState<Filter>('Todas')
    const news = useNews()

    if (!news) return null

    const list = news.filter((n) => filter === 'Todas' || n.category === filter)

    return (
        <>
            <Chips label="Filtrar notícias" options={filters} value={filter} onChange={setFilter} />
            <div className="space-y-3">
                {list.map((n, i) => (
                    <NewsCard key={n.id} item={n} featured={i === 0 && filter === 'Todas'} />
                ))}
            </div>
        </>
    )
}