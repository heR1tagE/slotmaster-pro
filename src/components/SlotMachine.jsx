import React, { useRef, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { createSelector } from 'reselect';
import { spin, toggleSpeedMode } from '../redux/reducers/gameReducer';
import '../styles/SlotMaster.scss';

const selectGameState = createSelector(
  (state) => state.game,
  (game) => ({
    reels: game.reels ?? ['🍒', '🍒', '🍒'],
    isSpinning: game.isSpinning ?? false,
    speedMode: game.speedMode ?? 'standard',
  })
);

const SlotMachine = () => {
  const canvasRef = useRef(null);
  const dispatch = useDispatch();

  const { reels, isSpinning, speedMode } = useSelector(selectGameState);

  const drawReels = useCallback(
    (positions, ctx) => {
      const canvasWidth = ctx.canvas.width;
      const canvasHeight = ctx.canvas.height;
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      const reelWidth = canvasWidth / reels.length;
      const centerOffset = reelWidth / 2;

      reels.forEach((reel, index) => {
        const x = index * reelWidth + centerOffset;
        const y = (positions[index] % 3) * (canvasHeight / 2); // Фіксована висота для 3 символів
        ctx.font = 'bold 40px Arial';
        ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'black';
        ctx.fillText(reel, x, canvasHeight / 2 + y);
      });
    },
    [reels]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let positions = [0, 0, 0];
    let speed = 0;
    const maxSpeed = speedMode === 'fast' ? 0.5 : 0.2;
    const deceleration = speedMode === 'fast' ? 0.03 : 0.01;

    const animate = () => {
      if (isSpinning) {
        if (speed < maxSpeed) speed += 0.05;
        positions = positions.map((pos) => pos + speed);
        drawReels(positions, ctx);
        animationFrameId = requestAnimationFrame(animate);
      } else if (speed > 0) {
        speed = Math.max(0, speed - deceleration);
        positions = positions.map((pos) => pos + speed);
        drawReels(positions, ctx);
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    drawReels(positions, ctx);
    if (isSpinning || speed > 0) animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isSpinning, speedMode, drawReels]);

  const handleSpin = useCallback(() => {
    dispatch(spin());
  }, [dispatch]);

  const handleToggleSpeed = useCallback(() => {
    dispatch(toggleSpeedMode());
  }, [dispatch]);

  return (
    <div className="slot-machine">
      <canvas ref={canvasRef} width={300} height={150} />
      <button className="spin-btn" onClick={handleSpin} disabled={isSpinning}>
        Спін!
      </button>
      <button className="speed-btn" onClick={handleToggleSpeed}>
        Режим: {speedMode === 'standard' ? 'Стандартний' : speedMode === 'fast' ? 'Швидкий' : 'Моментально'}
      </button>
    </div>
  );
};

export default React.memo(SlotMachine);