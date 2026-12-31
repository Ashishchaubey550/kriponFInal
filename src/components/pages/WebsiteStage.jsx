import desktop from '../../assets/work/mark-desktop.webp'
import phone from '../../assets/work/mark-phone.webp'

// One real client website, shown five ways. The step comes from the parent's data-step.
export default function WebsiteStage() {
    return (
        <div className="site-stage">
            <div className="site-window">
                <img src={desktop} alt="" className="site-wide" width="1600" height="1000" />
                <div className="site-plan"><i /><i /><i /><i /><i /><i /></div>
                <img src={phone} alt="" className="site-tall" width="780" height="1688" loading="lazy" />
                <div className="site-search">
                    <p className="site-query">mark construction hyderabad</p>
                    <span>mark-construction-v2.vercel.app</span>
                    <b>Mark Construction: homes and offices in Hyderabad</b>
                    <p>Construction and interior design, from the first sketch to the day we hand you the keys.</p>
                    <ul><li>Services</li><li>Our work</li><li>Get a quote</li></ul>
                </div>
            </div>
            <div className="site-note site-enquiry"><b>New enquiry</b><p>Hello, we want to build a home in Hyderabad. Can we meet this week?</p></div>
            <div className="site-note site-ask"><p>Please change the phone number on our website.</p></div>
            <div className="site-note site-done"><p>Done. It is live now.</p></div>
        </div>
    )
}
