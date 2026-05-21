import React from "react";

function About() {
    return (
        <main className="page-shell">
            <div className="bank-panel">
                <span className="section-kicker">About SBI Digital</span>
                <h1 className="mt-2 mb-3">Welcome to Banking System</h1>
                <p className="mb-0">
                    A decorative digital banking interface for account opening, deposits, withdrawals,
                    transfers, and balance enquiry.
                </p>
                <div className="info-band">
                    <div className="stat-tile">
                        <span>Accounts</span>
                        <strong>SBI Series</strong>
                    </div>
                    <div className="stat-tile">
                        <span>Services</span>
                        <strong>24/7</strong>
                    </div>
                    <div className="stat-tile">
                        <span>Experience</span>
                        <strong>Secure</strong>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default About;
