import React from "react";
import BankFooter from "./BankFooter";

function PinChange() {
    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Security desk</span>
                <h2>Change PIN</h2>
            </section>

            <main className="page-shell">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-6">
                        <div className="bank-panel">
                            <div className="mb-3">
                                Account Number
                                <input className="form-control" />
                            </div>
                            <div className="mb-3">
                                Enter PIN
                                <input type="password" className="form-control" />
                            </div>
                            <div className="mb-4">
                                Enter New PIN
                                <input type="password" className="form-control" />
                            </div>

                            <div className="text-center">
                                <button className="bank-btn">
                                    Update PIN
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Protect your banking credentials" />
        </div>
    );
}

export default PinChange;
