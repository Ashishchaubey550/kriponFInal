import { useState } from 'react'

export default function DesignDemo() {
    const [split, setSplit] = useState(50)
    return (
        <div className="demo">
            <div className="compare" style={{ '--split': `${split}%` }}>
                <div className="after" aria-hidden="true">
                    <p className="after-title">Pay your bill</p>
                    <p className="after-sum">₹1,240</p>
                    <p>Due on Friday, 14 March</p>
                    <span className="after-pay">Pay ₹1,240</span>
                    <span className="after-more">See what you used</span>
                </div>
                <div className="before" aria-hidden="true">
                    <p><b>BILL PAYMENT PORTAL!!!</b></p>
                    <table><tbody>
                        <tr><td>Consumer No.*</td><td><i /></td></tr>
                        <tr><td>Bill Ref ID*</td><td><i /></td></tr>
                        <tr><td>Bill Type Code</td><td><i /></td></tr>
                        <tr><td>Amt. Payable</td><td>1240.00/-</td></tr>
                        <tr><td>Re-enter Amt*</td><td><i /></td></tr>
                    </tbody></table>
                    <p className="before-warn">*Do not press BACK or REFRESH</p>
                    <p><span>RESET</span> <span>CANCEL</span> <span>SUBMIT</span> <span>HELP</span></p>
                    <p className="before-warn">Error 402: Invalid Input</p>
                </div>
                <input type="range" min="0" max="100" value={split} aria-label="Compare the screen before and after design" onChange={(event) => setSplit(Number(event.target.value))} />
            </div>
            <p className="demo-hint">Drag across to see the same screen before and after</p>
        </div>
    )
}
