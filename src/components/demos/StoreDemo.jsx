import print from '../../assets/work/roop-print.webp'
import { useRef, useState } from 'react'

const colours = [['Pink', '#ff5fa8'], ['Yellow', '#ffc928'], ['Green', '#14b88a'], ['Black', '#1c1a22']]
const PRICE = 799
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const Tee = (props) => (
    <svg viewBox="0 0 120 110" aria-hidden="true" {...props}>
        <path d="M42 6 24 13 3 38l16 17 11-9v58h60V46l11 9 16-17L96 13 78 6c-3 8-10 12-18 12S45 14 42 6Z" fill="currentColor" />
        <image href={print} x="39" y="36" width="42" height="54" preserveAspectRatio="xMidYMid slice" />
    </svg>
)

export default function StoreDemo() {
    const [colour, setColour] = useState(0)
    const [items, setItems] = useState(0)
    const tee = useRef(null)
    const cart = useRef(null)

    const add = () => {
        const start = tee.current.getBoundingClientRect()
        const end = cart.current.getBoundingClientRect()
        if (calm()) return setItems((n) => n + 1)
        const copy = tee.current.cloneNode(true)
        Object.assign(copy.style, { position: 'fixed', left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px`, zIndex: 60, pointerEvents: 'none', color: colours[colour][1] })
        document.body.append(copy)
        const x = end.left + end.width / 2 - start.left - start.width / 2
        const y = end.top + end.height / 2 - start.top - start.height / 2
        copy.animate([
            { transform: 'none' },
            { transform: `translate(${x * 0.45}px, ${y - 60}px) scale(.55) rotate(-25deg)`, offset: 0.55 },
            { transform: `translate(${x}px, ${y}px) scale(.08) rotate(20deg)` },
        ], { duration: 700, easing: 'cubic-bezier(.5, 0, .4, 1)' }).onfinish = () => {
            copy.remove()
            setItems((n) => n + 1)
            cart.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 260)
        }
        return undefined
    }

    return (
        <div className="demo store">
            <div className="store-cart" ref={cart} role="status">
                {items === 0 ? 'Cart is empty' : `${items} in cart, ₹${(items * PRICE).toLocaleString('en-IN')}`}
            </div>
            <div className="store-tee" style={{ color: colours[colour][1] }}><span ref={tee}><Tee /></span></div>
            <div className="demo-tools">
                <p><b>Printed T-shirt</b><br />₹{PRICE}</p>
                <fieldset className="swatches">
                    <legend>Colour</legend>
                    {colours.map(([name, value], i) => <button key={name} type="button" aria-label={name} aria-pressed={i === colour} style={{ background: value }} onClick={() => setColour(i)} />)}
                </fieldset>
                <button type="button" className="button" onClick={add}>Add to cart</button>
            </div>
        </div>
    )
}
