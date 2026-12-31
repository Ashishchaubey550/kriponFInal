// A small helper built from the same blocks as the logo.
const BODY = [
    '..x..x..',
    '..x..x..',
    'xxxxxxxx',
    'xxxxxxxx',
    'xxxxxxxx',
    'xxxxxxxx',
    'xxxxxxxx',
    '.xx..xx.',
]

export default function Buddy({ talking = false }) {
    return (
        <svg className="buddy" data-talking={talking} viewBox="0 0 80 80" aria-hidden="true">
            {BODY.flatMap((row, y) => [...row].map((cell, x) => cell === 'x' && (
                <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="10.3" height="10.3" className={y < 2 || y === 7 ? 'shade' : undefined} />
            )))}
            <g className="buddy-eyes"><rect x="17" y="29" width="13" height="17" /><rect x="50" y="29" width="13" height="17" /></g>
            <rect className="buddy-mouth" x="28" y="55" width="24" height="7" />
        </svg>
    )
}
