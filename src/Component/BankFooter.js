import React from "react";
import img from "../1.jpg";

function BankFooter({ text }) {
    return (
        <footer className="bank-footer">
            <p className="m-0 d-flex align-items-center justify-content-center flex-wrap">
                <img src={img} alt="" />
                <span>2026 State Bank of India | {text}</span>
            </p>
        </footer>
    )
}

export default BankFooter;
