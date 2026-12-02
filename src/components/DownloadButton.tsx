import { useState } from 'react'
import { openCourseFile } from '../lib/files'
import { Icon } from './Icon'

interface Props {
    path: string | null
    fileName: string
    label: string
}

export default function DownloadButton({ path, fileName, label }: Props) {
    const [busy, setBusy] = useState(false)
    const [msg, setMsg] = useState('')

    function show(text: string) {
        setMsg(text)
        setTimeout(() => setMsg(''), 4000)
    }

    async function handleClick() {
        if (!path) {
            show('Arquivo ainda não disponível.')
            return
        }
        setBusy(true)
        const error = await openCourseFile(path, fileName)
        setBusy(false)
        if (error) show(error)
    }

    return (
        <div className="relative flex-none">
            <button
                type="button"
                onClick={handleClick}
                disabled={busy}
                aria-label={label}
                className="grid h-[38px] w-[38px] place-items-center rounded-full bg-surface disabled:opacity-50"
            >
                <Icon name="dl" className="h-[18px] w-[18px]" />
            </button>
            {msg && (
                <p
                    role="status"
                    className="absolute right-0 top-full z-10 mt-1.5 w-56 rounded-lg bg-navy p-2.5 text-xs text-white shadow-lg"
                >
                    {msg}
                </p>
            )}
        </div>
    )
}