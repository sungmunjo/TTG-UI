export function Logo() {
    return (
        <span className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
                <path d="M12 3h9a8 8 0 0 1 8 8v2a8 8 0 0 1-8 8" className="fill-sun" />
                <path d="M11 7h6a8 8 0 0 1 8 8v1a8 8 0 0 1-8 8h-5l-6 5v-6.2A8 8 0 0 1 3 16v-1a8 8 0 0 1 8-8z" className="fill-primary" />
            </svg>
            <span className="text-lg font-extrabold tracking-tight">TalkTogether</span>
        </span>
    );
}
