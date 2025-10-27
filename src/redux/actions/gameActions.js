export const spinReels = () => (dispatch) => {
  dispatch({ type: 'SPIN_START' });
  setTimeout(() => {
    const symbols = ['🍒', '🍋', '7'];
    const newReels = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];
    dispatch({ type: 'SPIN_END', payload: { reels: newReels } });
  }, 2000);
};