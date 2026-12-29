import { LOWLANDS, SUMMIT } from "./altitude";

/**
 * Última altura que mostró la cabecera. Vive fuera de React para que, al
 * cambiar de página, la cuenta siga desde donde quedó.
 */
let last: number | null = null;

export type Needle = {
  /** Sigue una altura que cambia: el desplazamiento de la página. */
  aim: (metres: number) => void;
  /** Viaja hasta la altura de otra página. */
  travel: (metres: number) => void;
  /** Al encender: recorre toda la escala, hasta el llano y de vuelta. */
  sweep: () => void;
  stop: () => void;
};

const ease = (t: number) => 1 - (1 - t) ** 3;

/** Recorrido completo de la aguja, como el de un tablero que se enciende. */
function sweepAt(t: number) {
  const turn = 0.3;
  const back = t < turn ? 1 - ease(t / turn) : ease((t - turn) / (1 - turn));
  return LOWLANDS + (SUMMIT - LOWLANDS) * back;
}

/** Aguja del altímetro: cuenta los metros de a poco en vez de saltar. */
export function createNeedle(paint: (metres: number) => void): Needle {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shown = last ?? SUMMIT;
  let target = shown;
  let trip: { start: number; ms: number; at: (t: number) => number } | null =
    null;
  let frame = 0;
  let before = 0;

  const show = (metres: number) => {
    shown = metres;
    last = metres;
    paint(metres);
  };

  const step = (now: number) => {
    if (trip) {
      const t = Math.min(1, Math.max(0, (now - trip.start) / trip.ms));
      show(trip.at(t));
      if (t === 1) trip = null;
    } else {
      const gap = target - shown;
      const elapsed = Math.min(64, Math.max(0, now - before));
      show(Math.abs(gap) < 1 ? target : shown + gap * (1 - Math.exp(-elapsed / 90)));
    }
    before = now;
    frame = trip || shown !== target ? window.requestAnimationFrame(step) : 0;
  };

  const run = () => {
    if (frame) return;
    before = window.performance.now();
    frame = window.requestAnimationFrame(step);
  };

  return {
    aim(metres) {
      target = metres;
      if (still || last === null) show(metres);
      else if (shown !== target) run();
    },
    travel(metres) {
      const from = shown;
      target = metres;
      if (still || last === null || from === metres) {
        show(metres);
        return;
      }
      trip = {
        start: window.performance.now(),
        ms: 900,
        at: (t) => from + (target - from) * ease(t),
      };
      run();
    },
    sweep() {
      target = SUMMIT;
      if (still) {
        show(SUMMIT);
        return;
      }
      trip = { start: window.performance.now(), ms: 1300, at: sweepAt };
      run();
    },
    stop() {
      window.cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
