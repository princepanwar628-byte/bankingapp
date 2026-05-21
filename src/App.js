import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./Component/Nav";
import Home from "./Component/Home";
import Login from "./Component/Login";
import About from "./Component/About";
import Contact from "./Component/Contact";
import CreateAccount from "./Component/CreateAccount";
import Withdrawl from "./Component/Withdrawl";
import Deposit from "./Component/Deposit";
import FundTransfer from "./Component/FundTransfer";
import BalanceEnquiry from "./Component/BalanceEnquiry";
import PinChnage from "./Component/PinChange";

function App() {
  return (
    <BrowserRouter>
      <div className="bank-app">

        <Nav />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/createaccount" element={<CreateAccount />} />
          <Route path="/withdrawl" element={<Withdrawl />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/fundtransfer" element={<FundTransfer />} />
          <Route path="/balanceenquiry" element={<BalanceEnquiry />} />
          <Route path="/pinchange" element={<PinChnage />} />



        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;
