import React from 'react';
import { useSelector } from 'react-redux';
import '../styles/App.css';

const BalanceDisplay = () => {
  // store uses a `game` slice (state.game). Read balance from that slice.
  const balance = useSelector((state) => state.game?.balance ?? 0);

  return (
    <div className="BalanceDisplay">
      Баланс: {balance}
    </div>
  );
};

export default BalanceDisplay;