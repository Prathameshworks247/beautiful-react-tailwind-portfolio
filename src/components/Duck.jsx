// Each character is one pixel; "." is empty.
const COLORS = { D: "#0a0a0a", Y: "#ffd21f", S: "#e8a800", O: "#ff6a1a", B: "#7fd4ff", W: "#ffffff" };

const BODY = [
  "..........DDDD....",
  ".........DYYYYD...",
  "........DYYYYYYD..",
  "........DDDDDDDD..",
  "........DYYDBWDOO.",
  "........DYYDBBDOOO",
  "........DYYYDDOOO.",
  ".DD.....DYYYYYD...",
  ".DYDDDDDYYYYYYYD..",
  ".DYYYYYYYYYYYYYD..",
  ".DYYSSSSSYYYYYYD..",
  "..DYYSSSYYYYYYD...",
  "...DYYYYYYYYYD....",
  "....DDDDDDDDD.....",
];
const LEGS_APART = [".....O.....O......", ".....OO....OO....."];
const LEGS_TOGETHER = [".......O.O........", ".......OOOO......."];

const pixels = (rows, top = 0) =>
  rows.flatMap((row, y) =>
    [...row].map(
      (c, x) =>
        COLORS[c] && (
          <rect key={`${x}-${y}`} x={x} y={y + top} width="1" height="1" fill={COLORS[c]} />
        )
    )
  );

export const Duck = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 16"
      shapeRendering="crispEdges"
      className="pointer-events-none fixed bottom-0 left-0 z-10 w-16 animate-stroll md:w-20"
    >
      {pixels(BODY)}
      <g className="animate-step">{pixels(LEGS_APART, BODY.length)}</g>
      <g className="animate-step opacity-0 [animation-delay:-0.25s]">
        {pixels(LEGS_TOGETHER, BODY.length)}
      </g>
    </svg>
  );
};
