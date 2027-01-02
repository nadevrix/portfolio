/** Con menos movimiento, ahorro de datos o red lenta queda el cartel. */
export function allowsClips() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData &&
    !connection?.effectiveType?.includes("2g")
  );
}
