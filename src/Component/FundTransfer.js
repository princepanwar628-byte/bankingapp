import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BankFooter from "./BankFooter";

function FundTransfer() {
    const [ac, setAc] = useState("");
    const [bac, setBac] = useState("");
    const [pin, setPin] = useState("");
    const [amt, setAmt] = useState("");
    const [msg, setMsg] = useState("");
    var nav = useNavigate()

    useEffect(() => {
        var checkLogin = async () => {
            var res = await axios.get("http://localhost:3000/uinfo")
            if (res.data.length < 1)
                nav("/login")
            else
                setAc(res.data[0].acno)
        }
        checkLogin()
    }, [nav])

    const getFund = async () => {
        try {
            var res = await axios.get("http://localhost:3000/account");
            var sender = res.data.find(
                item => Object.is(item.acno, ac) && Object.is(String(item.pin), String(pin))
            );
            var receiver = res.data.find(
                item => Object.is(item.acno, bac)
            );
            if (!sender) {
                setMsg("Invalid Account or PIN");
                return;
            }
            if (!receiver) {
                setMsg("Beneficiary Account Not Found");
                return;
            }
            var amount = parseInt(amt);
            var senderBalance = parseInt(sender.amount);

            if (amount > senderBalance) {
                setMsg("Insufficient Balance");
                return;
            }
            sender.amount = senderBalance - amount;
            await axios.put(`http://localhost:3000/account/${sender.id}`, sender);

            receiver.amount = parseInt(receiver.amount) + amount;
            await axios.put(`http://localhost:3000/account/${receiver.id}`, receiver);

            var date = new Date().toLocaleDateString()
            await axios.post("http://localhost:3000/mytrans", { "acno": ac, "amount": amt, "date": date, "des": "Transfer" })
            await axios.post("http://localhost:3000/mytrans", { "acno": bac, "amount": amt, "date": date, "des": "Receive" })

            setMsg(`${amount} transferred successfully. Your balance: ${sender.amount}`);
        } catch (error) {
            console.error(error);
            setMsg("Something went wrong");
        }
    };

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Move money</span>
                <h2>Transfer Money Instantly</h2>
            </section>

            <main className="page-shell">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div className="bank-panel">
                            {msg && (
                                <div className="alert bank-alert">
                                    <h4 className="m-0">{msg}</h4>
                                </div>
                            )}

                            <div className="mb-3">
                                Beneficiary Account Number
                                <input className="form-control" onChange={(e) => setBac(e.target.value)} />
                            </div>
                            <div className="mb-3">
                                Your PIN
                                <input type="password" className="form-control" onChange={(e) => setPin(e.target.value)} />
                            </div>
                            <div className="mb-4">
                                Amount to Transfer
                                <input type="number" className="form-control" onChange={(e) => setAmt(e.target.value)} />
                            </div>

                            <div className="text-center">
                                <button className="bank-btn" onClick={getFund}>
                                    Transfer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Fast and reliable money transfers" />
        </div>
    );
}

export default FundTransfer;
