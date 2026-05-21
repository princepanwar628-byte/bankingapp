import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BankFooter from "./BankFooter";

function Login() {
    var [ac, setAc] = useState("")
    var [pin, setPin] = useState("")
    var [msg, setMsg] = useState("")
    var nav = useNavigate()

    useEffect(() => {
        var checkLogin = async () => {
            var res = await axios.get("http://localhost:3000/uinfo")
            if (res.data.length > 0)
                nav("/")
        }
        checkLogin()
    }, [nav])

    var getLogin = async () => {
        var res = await axios.get("http://localhost:3000/account")
        var dt = res.data.filter((item) => Object.is(item.acno, ac) && Object.is(String(item.pin), String(pin)))
        if (dt.length > 0) {
            var d = { "acno": ac, "name": dt[0].name }
            await axios.post("http://localhost:3000/uinfo", d)
            setMsg("Login Successful")
        }
        else
            setMsg("Invalid Account or Pin")
    }

    return (
        <div>
            <section className="bank-page-title">
                <span className="section-kicker">Member access</span>
                <h2>User Login</h2>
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

                            <div className="mb-3">
                                Enter Account Number
                                <input type="text" className="form-control" onInput={(e) => setAc(e.target.value)} />
                            </div>

                            <div className="mb-4">
                                Enter Pin Number
                                <input type="password" className="form-control" onInput={(e) => setPin(e.target.value)} />
                            </div>

                            <div className="text-center">
                                <button className="bank-btn" onClick={() => getLogin()}>
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BankFooter text="Safe and hassle-free banking" />
        </div>
    );
}

export default Login;
