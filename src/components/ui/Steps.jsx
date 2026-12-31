import { steps } from '../../data/site'

export default function Steps({ title = 'From first call to live website', items = steps }) {
    return (
        <section className="steps">
            <div className="wrap section">
                <h2 className="heading">{title}</h2>
                <ol>
                    {items.map((step) => (
                        <li key={step.name}>
                            <h3>{step.name}</h3>
                            <p>{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
