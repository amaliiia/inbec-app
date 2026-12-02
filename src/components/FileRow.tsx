import DownloadButton from './DownloadButton'
import { Card } from './ui'

interface Props {
    ext: string
    title: string
    subtitle: string
    filePath: string | null
    accent?: boolean
}

export default function FileRow({ ext, title, subtitle, filePath, accent }: Props) {
    return (
        <Card className="flex items-center gap-3">
            <div
                className={`grid h-[46px] w-[42px] flex-none place-items-end justify-items-center rounded-lg pb-1.5 text-[10px] font-extrabold text-white ${accent ? 'bg-wine' : 'bg-navy'
                    }`}
            >
                {ext}
            </div>
            <div className="min-w-0 flex-1">
                <b className="block text-[15px]">{title}</b>
                <p className="text-[13px] text-muted">{subtitle}</p>
            </div>
            <DownloadButton path={filePath} fileName={`${title}.${ext.toLowerCase()}`} label={`Baixar ${title}`} />
        </Card>
    )
}