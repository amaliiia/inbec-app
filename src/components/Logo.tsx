export default function Logo({ size = 24 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 11.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5l-6 3z" fill="#16325C" />
            <path d="M12 4l10 5-10 5L2 9z" fill="#0B1F3A" />
            <path d="M21 9.5V15" stroke="#8C1C2E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="21" cy="16.2" r="1.3" fill="#8C1C2E" />
        </svg>
    )
}