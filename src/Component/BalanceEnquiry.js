import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BankFooter from "./BankFooter";

function BalanceInquiry() {
    const [msg, setMsg] = useState("");
    const [acno, setAcno] = useState("");
    var nav = useNavigate()

    useEffect(() => {
        var checkLogin = async () => {
            var res = await axios.get("http://localhost:3000/uinfo")
            if (res.data.length < 1)
                nav("/login")
            else
                setAcno(res.data[0].acno)
        }
        checkLogin()
    }, [nav])

    const getBalance = async () => {
        var res = await axios.get("http://localhost:3000/account");
        var account = res.data.filter(
            item => Object.is(item.acno, acno)
        );

        if (account.length > 0) {
            setMsg(`Your balance is: ${account[0].amount}`);
        } else {
            setMsg("Invalid Account or PIN");
        }
    }

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Account insight</span>
                <h2>View Your Account Balance</h2>
            </section>

            <main className="page-shell">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-6">
                        <div className="bank-panel text-center">
                            {msg && (
                                <div className="alert bank-alert">
                                    <h4 className="m-0">{msg}</h4>
                                </div>
                            )}

                            <button className="bank-btn" onClick={getBalance}>
                                Show Balance
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Stay updated and stay in control" />
        </div>
    )
}

export default BalanceInquiry;
