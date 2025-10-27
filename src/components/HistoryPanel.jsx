import React from 'react';
import { useSelector } from 'react-redux';

const HistoryPanel = () => {
  const history = useSelector((state) => state.game.history ?? [], (prev, next) => 
    prev.length === next.length && prev.every((item, index) => item === next[index])
  );
  return (
    <div className="history">
      <h3>Історія спінів</h3>
      <ul>
        {history.map((spin, index) => (
          <li key={index}>
            {spin.reels.join(' | ')} - {spin.win ? 'Виграш!' : 'Програш'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default React.memo(HistoryPanel);