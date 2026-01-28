import './App.css'
import React from 'react';
import Axios from 'axios';

function App() {
  const [transactions, setTransactions] = React.useState([]);
  const [amountInput, setAmountInput] = React.useState(0);
  const [description, setDescription] = React.useState(null);

  const fetchTransactions = async () => {
    try {
      const res = await Axios.get('http://localhost:3000/transactions')
      console.log('transaction data', res.data.transactions)
      setTransactions(res.data.transactions)
    } catch (e) {
      console.log(e);
    }
  }

  React.useEffect(() => {
    fetchTransactions();
  }, [])

  const handleSubmit = async (e) => {
    console.log('helloo');

    const res = await Axios.post('http://localhost:3000/transaction', {
      amount: amountInput,
      description,
    });

    console.log(res);
  }

  return (

    <>
      <div className='mainForm'>
        <span>amount</span>
        <input name='amount' value={amountInput} onChange={e => setAmountInput(e.target.value)}/>
        <span>description</span>
        <input name='description' value={description} onChange={e => setDescription(e.target.value)}/>

        <button onClick={e => handleSubmit(e)}>submit</button>
      </div>
      <li>
        {transactions.map((transaction) => <span>{transaction.value} - {transaction.description}</span>)}
      </li>
    </>
  )
}

export default App
