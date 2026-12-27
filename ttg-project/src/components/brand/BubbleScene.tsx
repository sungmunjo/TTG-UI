// 말풍선 안에 모인 사람들. 메인 화면과 로그인·회원가입 화면에서 함께 쓴다.
const people = [
    { x: 20, y: 40, w: 250, h: 200, tail: 'left', bg: '#ffc93f', skin: '#f3b48b', hair: '#3a2430', shirt: '#ffffff', long: true },
    { x: 300, y: 10, w: 220, h: 180, tail: 'right', bg: '#b9d6ff', skin: '#c98a62', hair: '#17193d', shirt: '#ff7458', long: false },
    { x: 70, y: 280, w: 210, h: 170, tail: 'left', bg: '#ffffff', skin: '#8d5a3f', hair: '#1d1420', shirt: '#ffc93f', long: false },
    { x: 310, y: 230, w: 240, h: 200, tail: 'right', bg: '#ff7458', skin: '#f6c7a4', hair: '#7a3b22', shirt: '#17193d', long: true },
] as const;

export function BubbleScene({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 570 490" className={className} role="img" aria-label="말풍선 안에서 이야기하는 네 사람">
            {people.map((p, i) => {
                const cx = p.w / 2;
                const head = p.h * 0.43;
                const r = p.h * 0.19;
                const tail = p.tail === 'left'
                    ? `M40 ${p.h - 20} L28 ${p.h + 34} L96 ${p.h - 6} Z`
                    : `M${p.w - 40} ${p.h - 20} L${p.w - 28} ${p.h + 34} L${p.w - 96} ${p.h - 6} Z`;
                return (
                    <g key={i} transform={`translate(${p.x} ${p.y})`}>
                        <clipPath id={`bubble-${i}`}>
                            <rect width={p.w} height={p.h} rx="44" />
                        </clipPath>
                        <path d={tail} fill={p.bg} />
                        <rect width={p.w} height={p.h} rx="44" fill={p.bg} />
                        <g clipPath={`url(#bubble-${i})`}>
                            {p.long && (
                                <rect x={cx - r * 1.3} y={head - r * 1.3} width={r * 2.6} height={r * 3.3} rx={r * 1.25} fill={p.hair} />
                            )}
                            <ellipse cx={cx} cy={p.h + r * 0.75} rx={r * 2.5} ry={r * 2.2} fill={p.shirt} />
                            <rect x={cx - r * 0.38} y={head + r * 0.5} width={r * 0.76} height={r * 1.25} rx={r * 0.38} fill={p.skin} />
                            <circle cx={cx} cy={head} r={r} fill={p.skin} />
                            <path
                                d={`M${cx - r * 1.08} ${head - r * 0.05} A${r * 1.08} ${r * 1.12} 0 0 1 ${cx + r * 1.08} ${head - r * 0.05} Q${cx + r * 0.3} ${head - r * 0.25} ${cx - r * 0.2} ${head - r * 0.62} Q${cx - r * 0.55} ${head - r * 0.15} ${cx - r * 1.08} ${head - r * 0.05}Z`}
                                fill={p.hair}
                            />
                            <circle cx={cx - r * 0.36} cy={head + r * 0.1} r={r * 0.09} fill="#17193d" />
                            <circle cx={cx + r * 0.36} cy={head + r * 0.1} r={r * 0.09} fill="#17193d" />
                            <path
                                d={`M${cx - r * 0.3} ${head + r * 0.42} Q${cx} ${head + r * 0.76} ${cx + r * 0.3} ${head + r * 0.42}`}
                                fill="none" stroke="#17193d" strokeWidth={r * 0.1} strokeLinecap="round"
                            />
                        </g>
                    </g>
                );
            })}
        </svg>
    );
}
