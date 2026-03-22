import React, { useState, useEffect } from "react";
import "./LoanCalculator.css";

function LoanCalculator(){
    const [amount, setAmount] = useState("");
    const [rate, setRate] = useState("");
    const [years, setYears] = useState("");
    const [emi, setEmi] = useState(null); 
    const [totalPayment, setTotalPayment] = useState(null);
    const [totalInterest, setTotalInterest] = useState(null);
    const calculateEMI = () => {
        if (amount <=0 || rate <= 0 || years <= 0){
            alert("Enter valid values");
            return;
        }
        const principal = parseFloat(amount);
        const interest = parseFloat(rate) / 100 / 12;
        const months = parseFloat(years) * 12;
        const emiValue = (principal * interest * Math.pow(1 + interest, months)) / (Math.pow(1 + interest, months) - 1);
        setEmi(emiValue.toFixed(2));
        const Payment = emiValue * months;
        const interestTotal = Payment - principal;
        setTotalPayment(Payment.toFixed(2));
        setTotalInterest(interestTotal.toFixed(2));
    };
    const resetFields = () => {
        setAmount("");
        setRate("");
        setYears("");
        setEmi(null);
        setTotalPayment(null);
        setTotalInterest(null);
    }
    return (
        <div className="container">
            <h2>Loan EMI Calculator</h2>
            <select>
                <option>Home Loan</option>
                <option>Car Loan</option>
                <option>Personal Loan</option>
            </select>
            <input
            type="number"
            placeholder="Loan Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            />
            <input
            type="number"
            placeholder="Interest Rate (%)"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            />
            <input 
            type="number"
            placeholder="Loan Tenure(Years)"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            />
            <input
            type="range"
            min="1"
            max="20"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            />
            <p>Interest Rate: {rate}%</p>

            <button onClick={calculateEMI}>Calculate EMI</button>
            <button onClick={resetFields}>Reset</button>
            
            {emi && (
                <>
                <h3>Monthly EMI: ₹ {emi} </h3>
                <h4>Total Payment: ₹ {totalPayment}</h4>
                <h4>Total Interest: ₹ {totalInterest}</h4>
                </>
            )}
        </div>
    );
}
export default LoanCalculator;