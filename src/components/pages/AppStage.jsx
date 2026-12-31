import living from '../../assets/work/mark-detail.webp'

function Screen({ kind }) {
    return (
        <div className={`room-screen room-${kind}`}>
            <div className="room-real">
                <p className="room-hello">Find your room</p>
                <div className="room-photo" style={{ backgroundImage: `url(${living})` }} />
                <p className="room-name">Living and dining</p>
                <p className="room-small">One long room with low seating</p>
                <div className="room-row"><span style={{ backgroundImage: `url(${living})` }} /><p>Dining for six<br /><small>Next to the garden</small></p></div>
                <div className="room-new"><b>New</b> Save rooms to a list</div>
                <span className="room-button">Book a visit</span>
            </div>
            <div className="room-sketch"><i /><i /><i /><i /><i /></div>
        </div>
    )
}

// An example app, from the plan to an update after launch.
export default function AppStage() {
    return (
        <div className="room-stage">
            {['left', 'main', 'right'].map((side) => (
                <div key={side} className={`room-phone room-${side}`}><Screen kind={`${side}-screen`} /></div>
            ))}
            <div className="room-plan">
                <div><b>First version</b><p>Browse rooms</p><p>Book a visit</p><p>Get a reminder</p></div>
                <div><b>Later</b><p>Save rooms</p><p>Chat</p><p>Pay in the app</p></div>
            </div>
            <p className="room-store room-store-left">App Store</p>
            <p className="room-store room-store-right">Google Play</p>
        </div>
    )
}
