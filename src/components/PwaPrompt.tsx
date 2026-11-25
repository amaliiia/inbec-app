import { useRegisterSW } from 'virtual:pwa-register/react'

export default function PwaPrompt() {
    const {
        offlineReady: [offlineReady, setOfflineReady],
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW()

    if (!offlineReady && !needRefresh) return null

    const close = () => {
        setOfflineReady(false)
        setNeedRefresh(false)
    }

    return (
        <div role="status"
            className="fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-[408px] items-center gap-3 rounded-xl bg-navy p-3.5 text-white shadow-lg">
            <p className="flex-1 text-sm">
                {needRefresh ? 'Nova versão disponível.' : 'App pronto para usar offline.'}
            </p>
            {needRefresh && (
                <button type="button" onClick={() => updateServiceWorker(true)}
                    className="rounded-lg bg-wine px-3 py-2 text-sm font-bold">
                    Atualizar
                </button>
            )}
            <button type="button" onClick={close} className="text-sm opacity-80">Fechar</button>
        </div>
    )
}