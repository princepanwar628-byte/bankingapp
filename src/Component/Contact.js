import React from "react";

function Contact() {
    return (
        <main className="page-shell">
            <div className="bank-panel">
                <span className="section-kicker">Support</span>
                <h1 className="mt-2 mb-3">Contact SBI Digital Desk</h1>
                <p className="mb-4">Reach your branch support team for account help, transaction support, and service requests.</p>
                <div className="info-band">
                    <div className="stat-tile">
                        <span>Helpline</span>
                        <strong>1800 SBI</strong>
                    </div>
                    <div className="stat-tile">
                        <span>Email</span>
                        <strong>support@sbi.bank</strong>
                    </div>
                    <div className="stat-tile">
                        <span>Branch</span>
                        <strong>India</strong>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Contact;
