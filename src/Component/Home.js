import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-kicker">Secure digital banking</span>
                    <h1>State Bank of India</h1>
                    <p>Open accounts, deposit funds, transfer money, and view balances from one polished banking desk.</p>
                    <div className="hero-actions mt-4">
                        <Link className="bank-btn text-decoration-none" to="/createaccount">Open Account</Link>
                        <Link className="bank-btn secondary text-decoration-none" to="/login">Login</Link>
                    </div>
                </div>
            </section>

            <div className="page-shell">
                <div className="quick-actions">
                    <Link className="action-card" to="/deposit">
                        <strong>Deposit</strong>
                        Add money to your active account with a clean confirmation flow.
                    </Link>
                    <Link className="action-card" to="/fundtransfer">
                        <strong>Transfer</strong>
                        Move funds between SBI accounts with beneficiary validation.
                    </Link>
                    <Link className="action-card" to="/balanceenquiry">
                        <strong>Balance</strong>
                        Check your current balance instantly after login.
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home;
