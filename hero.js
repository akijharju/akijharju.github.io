/**
 * Draws the header graphic: columns of points that are scattered on the left
 * and settle into a tidy bar chart towards the right.
 */
{
  const COLUMNS = 48;
  const STEP = 25;

  // A seeded generator keeps the picture identical on every page load.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  let dots = "";
  for (let col = 0; col < COLUMNS; col++) {
    const progress = col / (COLUMNS - 1);
    const disorder = Math.max(0, 1 - progress * 1.5) ** 1.3;
    const height = Math.round(4 + 5 * progress + 2 * Math.sin(col * 0.7));

    for (let row = 0; row < height; row++) {
      const x = 12 + col * STEP + (random() - 0.5) * 160 * disorder;
      const tidyY = 288 - row * 22;
      const y = tidyY + (random() * 280 + 10 - tidyY) * Math.min(1, disorder * 1.6);
      const type = row >= height - 2 ? ' class="top"' : "";
      dots += `<circle${type} cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>`;
    }
  }
  document.getElementById("dots").innerHTML = dots;
}
