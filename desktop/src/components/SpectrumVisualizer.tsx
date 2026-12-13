import React, { useEffect, useRef } from 'react';

interface SpectrumVisualizerProps {
  analyserRef: React.RefObject<AnalyserNode | null>;
  isPlaying: boolean;
  accentColor?: string;
  width?: number;
  height?: number;
}

export const SpectrumVisualizer: React.FC<SpectrumVisualizerProps> = ({
  analyserRef,
  isPlaying,
  accentColor = '#ff2a3c',
  width = 136,
  height = 28
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    const bars = 22;
    const bins = new Uint8Array(32);

    const draw = () => {
      phase += 0.08;
      ctx.clearRect(0, 0, width, height);

      const analyser = analyserRef.current;
      let hasSignal = false;
      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(bins);
        hasSignal = bins.some((v) => v > 2);
      }

      const barW = Math.floor((width - (bars - 1) * 2) / bars);
      for (let i = 0; i < bars; i++) {
        let norm = 0.14;
        if (hasSignal) {
          norm = Math.max(0.1, bins[i % bins.length] / 255);
        } else if (isPlaying) {
          norm = 0.25 + 0.55 * Math.abs(Math.sin(phase + i * 0.48));
        } else {
          norm = 0.12 + 0.14 * Math.abs(Math.sin(phase * 0.35 + i * 0.42));
        }

        const barH = Math.max(3, Math.round(norm * (height - 2)));
        const x = i * (barW + 2);
        const y = height - barH;

        ctx.fillStyle = accentColor;
        ctx.globalAlpha = 0.55 + norm * 0.45;
        ctx.fillRect(x, y, barW, barH);
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [analyserRef, isPlaying, accentColor, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} style={{ display: 'block', flexShrink: 0 }} aria-hidden="true" />;
};
