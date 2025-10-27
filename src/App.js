import React from 'react';
import SlotMachine from './components/SlotMachine';
import BalanceDisplay from './components/BalanceDisplay';
import HistoryPanel from './components/HistoryPanel';
import { useDispatch } from 'react-redux';
import { addBalance } from './redux/reducers/gameReducer';
import './styles/App.css';

function App() {
  const dispatch = useDispatch();

  const handleReplenish = () => {
    dispatch(addBalance(100));
  };
  return (
    <div className="App">
      <button className="replenish-btn" onClick={handleReplenish}>
        Пополнить +100
      </button>
      <h1>SlotMaster Pro</h1>
      <BalanceDisplay />
      <SlotMachine />
      <HistoryPanel />
    </div>
  );
}

export default App;