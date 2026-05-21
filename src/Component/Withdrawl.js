import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BankFooter from "./BankFooter";

function WithDrawl() {
    var [acno, setAcno] = useState("")
    var [amt, setAmt] = useState("")
    var [msg, setMsg] = useState("")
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

    var getwith = async () => {
        if (!amt || amt <= 0) {
            setMsg("Enter valid amount")
            return
        }

        var res = await axios.get("http://localhost:3000/account")
        var dt = res.data.filter(item => Object.is(item.acno, acno))
        var camt = parseInt(dt[0].amount)
        var wamt = parseInt(amt)

        if (camt >= wamt) {
            camt = camt - wamt
            var id = dt[0].id
            var d = dt[0]
            d.amount = camt
            await axios.put(`http://localhost:3000/account/${id}`, d)

            var date = new Date().toLocaleDateString()
            var tn = {
                "acno": acno,
                "amount": wamt,
                "date": date,
                "des": "withdraw"
            }
            await axios.post("http://localhost:3000/mytrans", tn)
            setMsg("After withdraw " + wamt + " Your Current balance is = " + camt)
        }
        else {
            setMsg("Insufficient balance")
        }
    }

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Cash desk</span>
                <h2>Withdraw Funds Securely</h2>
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
                                Enter Amount to Withdraw
                                <input type="number" className="form-control" onInput={(e) => setAmt(e.target.value)} />
                            </div>

                            <div className="text-center">
                                <button className="bank-btn" onClick={() => getwith()}>
                                    Withdraw
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Safe and hassle-free withdrawals" />
        </div>
    );
}

export default WithDrawl;
