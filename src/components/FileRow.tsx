import { Icon } from './Icon'
import { Card } from './ui'

interface Props { ext: string; title: string; subtitle: string; accent?: boolean }

export default function FileRow({ ext, title, subtitle, accent }: Props) {
    return (
        <Card className="flex items-center gap-3">
            <div className={`grid h-[46px] w-[42px] flex-none place-items-end justify-items-center rounded-lg pb-1.5 text-[10px] font-extrabold text-white ${accent ? 'bg-wine' : 'bg-navy'}`}>
                {ext}
            </div>
            <div className="min-w-0 flex-1">
                <b className="block text-[15px]">{title}</b>
                <p className="text-[13px] text-muted">{subtitle}</p>
            </div>
            {/* O download real será ligado ao Supabase Storage na Etapa 9 */}
            <button type="button" aria-label={`Baixar ${title}`}
                className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-surface">
                <Icon name="dl" className="h-[18px] w-[18px]" />
            </button>
        </Card>
    )
}