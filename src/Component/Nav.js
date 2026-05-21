import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Nav() {
    var [st, setSt] = useState(false)
    var [uname, setUname] = useState("")
    var nav = useNavigate()

    useEffect(() => {
        var checkLogin = async () => {
            var res = await axios.get("http://localhost:3000/uinfo")
            if (res.data.length > 0) {
                setSt(true)
                setUname(res.data[0].name)
            }
            else {
                setSt(false)
                setUname("")
            }
        }
        checkLogin()
    }, [])

    var lout = async () => {
        var res = await axios.get("http://localhost:3000/uinfo")
        if (res.data.length > 0) {
            var id = res.data[0].id
            await axios.delete(`http://localhost:3000/uinfo/${id}`)
        }
        setSt(false)
        setUname("")
        alert("Logout Succesfully")
        nav("/")
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bank-navbar sticky-top">
            <div className="container-fluid px-lg-4">
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <span className="brand-mark">SBI</span>
                    <span>
                        <p className="brand-title">State Bank</p>
                        <p className="brand-subtitle">Digital Banking</p>
                    </span>
                </Link>

                <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
                        <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/createaccount">Create Account</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/deposit">Deposit</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/withdrawl">Withdraw</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/fundtransfer">Transfer</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/balanceenquiry">Balance</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/pinchange">PIN</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
                        <li className="nav-item ms-lg-2">
                            {
                                st ?
                                    <span className="user-pill">
                                        Welcome {uname}
                                        <button className="bank-btn secondary py-1 px-3 min-auto" onClick={() => lout()}>Logout</button>
                                    </span>
                                    :
                                    <Link className="nav-link" to="/login">Logout</Link>
                            }
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Nav;
