import { useCallback, useEffect, useRef, useState } from 'react'
import { syncAll } from './sync'

const MIN_INTERVAL = 5 * 60 * 1000 // no máximo uma sincronização a cada 5 min

export function useSync() {
    const [syncing, setSyncing] = useState(false)
    const last = useRef(0)

    const run = useCallback(async (force = false) => {
        if (!navigator.onLine) return
        if (!force && Date.now() - last.current < MIN_INTERVAL) return
        last.current = Date.now()
        setSyncing(true)
        try {
            await syncAll()
        } finally {
            setSyncing(false)
        }
    }, [])

    useEffect(() => {
        void run()
        const onOnline = () => void run(true)
        const onVisible = () => {
            if (document.visibilityState === 'visible') void run()
        }
        window.addEventListener('online', onOnline)
        document.addEventListener('visibilitychange', onVisible)
        return () => {
            window.removeEventListener('online', onOnline)
            document.removeEventListener('visibilitychange', onVisible)
        }
    }, [run])

    return { syncing, run }
}