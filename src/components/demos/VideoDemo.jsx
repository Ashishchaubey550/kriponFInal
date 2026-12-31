import { useEffect, useRef, useState } from 'react'
import { featuredProjects } from '../../data/projects'

const LENGTH = 8
const clips = [
    { from: 0, to: 1.8, words: ['Four', 'businesses.'] },
    { from: 1.8, to: 3.6, words: ['Four', 'different', 'looks.'] },
    { from: 3.6, to: 5.8, words: ['No', 'templates.'] },
    { from: 5.8, to: LENGTH, words: ['Yours', 'is', 'next.'] },
]

export default function VideoDemo() {
    const [time, setTime] = useState(0.9)
    const [playing, setPlaying] = useState(false)
    const last = useRef(0)

    useEffect(() => {
        if (!playing) return undefined
        let frame
        last.current = performance.now()
        const run = (now) => {
            const passed = (now - last.current) / 1000
            last.current = now
            setTime((t) => (t + passed) % LENGTH)
            frame = requestAnimationFrame(run)
        }
        frame = requestAnimationFrame(run)
        return () => cancelAnimationFrame(frame)
    }, [playing])

    const index = Math.max(0, clips.findIndex((clip) => time < clip.to))
    const clip = clips[index]
    const local = (time - clip.from) / (clip.to - clip.from)
    const cut = Math.max(0, 1 - local * 5)

    return (
        <div className="demo video">
            <div className="video-frame">
                <img src={featuredProjects[index].desktop} alt="" style={{ transform: `scale(${1.55 - local * 0.35}) translate(${(index % 2 ? 1 : -1) * (6 - local * 9)}%, ${cut * 14}%)`, filter: `blur(${cut * 9}px)` }} />
                <p>{clip.words.map((word, i) => {
                    const shown = Math.min(1, Math.max(0, local * 7 - i * 0.9))
                    return <span key={word} style={{ opacity: shown, transform: `translateY(${(1 - shown) * 60}%) rotate(${(1 - shown) * -8}deg)` }}>{word}</span>
                })}</p>
            </div>
            <div className="video-tools">
                <button type="button" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
                <div className="timeline">
                    {clips.map((item, i) => <i key={item.from} data-on={i === index} style={{ left: `${(item.from / LENGTH) * 100}%`, width: `${((item.to - item.from) / LENGTH) * 100}%`, backgroundImage: `url(${featuredProjects[i].desktop})` }} />)}
                    <b style={{ left: `${(time / LENGTH) * 100}%` }} />
                    <input type="range" min="0" max={LENGTH - 0.01} step="0.01" value={time} aria-label="Video position" aria-valuetext={`${time.toFixed(1)} seconds`} onChange={(event) => { setPlaying(false); setTime(Number(event.target.value)) }} />
                </div>
            </div>
        </div>
    )
}
