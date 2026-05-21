import axios from "axios";
import React, { useState } from "react";
import BankFooter from "./BankFooter";

function CreateAccount() {
    var [account, setAccount] = useState({
        "acno": "",
        "pin": "",
        "name": "",
        "fname": "",
        "email": "",
        "phone": "",
        "gender": "",
        "country": "",
        "state": "",
        "city": "",
        "amount": ""
    })

    var [msg, setMsg] = useState("")

    function handleInput(e) {
        setAccount({ ...account, [e.target.name]: e.target.value })
    }

    async function cAccount() {
        var res = await axios.get("http://localhost:3000/account")
        var accountNumbers = res.data
            .map(item => parseInt(String(item.acno).replace(/\D/g, "")))
            .filter(num => !isNaN(num))
        var nextNumber = accountNumbers.length > 0 ? Math.max(...accountNumbers) + 1 : 101
        var ac = "SBI" + nextNumber

        var newAccount = {
            ...account,
            acno: ac
        }
        setAccount(newAccount);
        await axios.post("http://localhost:3000/account", newAccount)
        setMsg("Account Created Successfully! Your Account Number is " + ac)
    }

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">New relationship</span>
                <h2>Create Your SBI Account</h2>
            </section>

            <main className="page-shell">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="bank-panel">
                            {msg && (
                                <div className="alert bank-alert" role="alert">
                                    <h4 className="m-0">{msg}</h4>
                                </div>
                            )}

                            <div className="row g-3">
                                <div className="col-md-6">
                                    Enter Pin
                                    <input className="form-control" name="pin" type="password" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Opening Amount
                                    <input className="form-control" name="amount" type="number" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Name
                                    <input className="form-control" name="name" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Father Name
                                    <input className="form-control" name="fname" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Email
                                    <input className="form-control" name="email" type="email" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Phone
                                    <input className="form-control" name="phone" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Gender
                                    <input className="form-control" name="gender" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    Country
                                    <input className="form-control" name="country" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    State
                                    <input className="form-control" name="state" onInput={(e) => handleInput(e)} />
                                </div>
                                <div className="col-md-6">
                                    City
                                    <input className="form-control" name="city" onInput={(e) => handleInput(e)} />
                                </div>
                            </div>

                            <div className="text-center mt-4">
                                <button className="bank-btn" onClick={() => cAccount()}>
                                    Open Account
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="SBI account numbers are created automatically" />
        </div>
    )
}

export default CreateAccount;
