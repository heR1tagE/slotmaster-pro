import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reels: ['🍒', '🍒', '🍒'],
  isSpinning: false,
  balance: 100,
  speedMode: 'standard',
  history: [],
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    // Mark spin started: deduct bet and set spinning flag
    startSpin: (state) => {
      if (state.balance < 10) return; // prevent spin if insufficient balance
      state.isSpinning = true;
      state.balance -= 10; // bet
    },
    // Finish spin with provided reels payload
    finishSpin: (state, action) => {
      const newReels = action.payload?.reels ?? state.reels;
      // If payload requests deduction (instant mode), deduct bet here.
      if (action.payload?.deduct) {
        state.balance = (state.balance || 0) - 10;
      }
      const win = newReels.every((r, i, arr) => r === arr[0]);
      state.reels = newReels;
      if (win) state.balance += 50; // payout
      state.isSpinning = false;
      state.history.push({
        reels: [...state.reels],
        win,
        timestamp: new Date().toLocaleTimeString(),
      });
      if (state.history.length > 5) state.history.shift();
    },
    toggleSpeedMode: (state) => {
      // Cycle through modes: standard -> fast -> instant -> standard
      if (state.speedMode === 'standard') state.speedMode = 'fast';
      else if (state.speedMode === 'fast') state.speedMode = 'instant';
      else state.speedMode = 'standard';
    },
    // Add balance (replenish) by amount (payload) or default 100
    addBalance: (state, action) => {
      const amount = typeof action.payload === 'number' ? action.payload : 100;
      state.balance = (state.balance || 0) + amount;
    },
  },
});

const { startSpin, finishSpin, toggleSpeedMode, addBalance } = gameSlice.actions;

// Async thunk to perform a spin: start -> wait -> finish
export const spin = () => (dispatch, getState) => {
  const state = getState().game;
  if (state.balance < 10) return; // safety
  const speedMode = state.speedMode || 'standard';

  // Instant mode: resolve immediately without animation. Deduct bet in finishSpin payload.
  if (speedMode === 'instant') {
    const symbols = ['🍒', '🍋', '7'];
    const newReels = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];
    // finishSpin will deduct the bet when payload.deduct is true
    dispatch(finishSpin({ reels: newReels, deduct: true }));
    return;
  }

  // Non-instant flows: mark start (deduct bet) then finish after a delay
  dispatch(startSpin());
  const delay = speedMode === 'fast' ? 800 : 2000;

  setTimeout(() => {
    const symbols = ['🍒', '🍋', '7'];
    const newReels = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];
    dispatch(finishSpin({ reels: newReels }));
  }, delay);
};

export { toggleSpeedMode, addBalance };
export default gameSlice.reducer;