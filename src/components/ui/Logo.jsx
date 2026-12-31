import mark from '../../assets/logo.webp'

// The logo file is white, so it is used as a mask and takes the text colour around it.
export default function Logo() {
    return (
        <span className="logo">
            <span className="logo-mark" style={{ '--logo': `url(${mark})` }} aria-hidden="true" />
            Kripon Digital
        </span>
    )
}
