import { useState } from "react";
import "./App.css";

function App() {

  let [total, setTotal] = useState(10000);


  let [money, setMoney] = useState({
    name: "",
    amount: 0,
  })

  let [records, setRecords] = useState([])



  // step 1
  let changeExpense = (e) => {
    let n = e.target.name;
    let v = e.target.value;

    setMoney({
      ...money,
      [n]: v,

    })
  }
  // 2nd step
  let handleSubmit = () => {
    setRecords([...records, money])
   setMoney({
    name:"",
    amount:0,
   })

let spent=money.amount;
    setTotal(total-spent);
  }

  return (
    <div className="app-container">
      <div className="expense-form">
        <h1>Total Amount: ${total}</h1>

        <label>Name</label>
        <input type="text" name="name" value={money.name} onChange={changeExpense} placeholder="Enter the Name of Spending." />

        <label>Expense</label>
        <input type="number" name="amount" value={money.amount} placeholder="Enter the Amount." onChange={changeExpense} />

        <button onClick={handleSubmit}>Add Expense</button>

        <h3>Expenses</h3>
        <div className="expenses-container">
          {
            records.map((v, i) => {
              return (
                <div className="expense-card" key={i}>
                  <p><strong>Expense:</strong> {v.name}</p>
                  <p><strong>Amount:</strong> ${v.amount}</p>
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default App;