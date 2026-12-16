/**
 * Draws the header graphic: loose points on the left, the same kind of points
 * stacked into a bar chart on the right. All points stay inside the viewBox.
 */
{
  const RADIUS = 6;
  const STEP = 20;
  const BASELINE = 290;
  const CHART_LEFT = 290;
  const BARS = [4, 6, 5, 8, 7, 10, 13];
  const LOOSE_COUNT = 42;

  // A seeded generator keeps the picture identical on every page load.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const circle = (x, y, className) =>
    `<circle class="${className}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${RADIUS}"/>`;

  // Reject candidates that land too close to an earlier point, so none overlap.
  const loose = [];
  for (let tries = 0; loose.length < LOOSE_COUNT && tries < 5000; tries++) {
    const x = 10 + random() * 230;
    const y = 10 + random() * 280;
    if (loose.every((dot) => Math.hypot(dot.x - x, dot.y - y) > 26)) {
      loose.push({ x, y });
    }
  }

  let dots = loose
    .map(({ x, y }, i) => circle(x, y, i % 6 === 0 ? "loose accent" : "loose"))
    .join("");

  BARS.forEach((height, bar) => {
    const className = bar === BARS.length - 1 ? "accent" : "";
    for (let row = 0; row < height; row++) {
      dots += circle(CHART_LEFT + bar * 36, BASELINE - row * STEP, className);
    }
  });

  document.getElementById("dots").innerHTML = dots;
}
