import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BankFooter from "./BankFooter";

function Deposit() {
    var [amt, setAmt] = useState("")
    var [msg, setMsg] = useState("")
    var [acno, setAcno] = useState("")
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

    var getDep = async () => {
        var res = await axios.get("http://localhost:3000/account")
        var dt = res.data.filter(item => Object.is(item.acno, acno))
        if (dt.length > 0) {
            var camt = parseInt(dt[0].amount)
            camt = camt + parseInt(amt)
            var id = dt[0].id
            var d = dt[0]
            d.amount = camt
            await axios.put(`http://localhost:3000/account/${id}`, d)
            var date = new Date().toLocaleDateString()
            var tn = { "acno": acno, "amount": amt, "date": date, "des": "deposit" }
            await axios.post("http://localhost:3000/mytrans", tn)

            setMsg("After Deposit " + amt + " Your Current balance is = " + camt)
        }
        else
            setMsg("Invalid Account or Pin")
    }

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Add money</span>
                <h2>Add Funds to Your Account</h2>
            </section>

            <main className="page-shell">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-6">
                        <div className="bank-panel">
                            {msg && (
                                <div className="alert bank-alert">
                                    <h4 className="m-0">{msg}</h4>
                                </div>
                            )}

                            <div className="mb-4">
                                Enter Amount to Deposit
                                <input type="number" className="form-control" onInput={(e) => setAmt(e.target.value)} />
                            </div>

                            <div className="text-center">
                                <button className="bank-btn" onClick={() => getDep()}>
                                    Deposit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Easy and secure deposits anytime" />
        </div>
    );
}

export default Deposit;
