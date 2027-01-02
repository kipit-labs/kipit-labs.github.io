/**
 * The K of the logo is ten dots, each its own colour, and each project takes one for its own logo. Slots 0-4 are its
 * spine, top to bottom, and 5-9 its arms: kipitid 0, kipitidy 1, kipitfit 2, kipitiny 3, kipitrek 4, kipitshare 5,
 * kipitspend 6, kipitchat 7, kipitdocs 8, kipitrip 9.
 */
const SPINE = ["#ff4fa3", "#8b5cf6", "#3dd6b0", "#f5c518", "#ff6b4a"];
const ARMS = ["#38bdf8", "#a3e635", "#ff9f1c", "#4f6bff", "#e5e5ea"];
/** Column (0-3) of each row's arm dot. */
const ARM_COL = [3, 2, 1, 2, 3];

export const colorOf = (slot: number) => (slot < 5 ? SPINE[slot] : ARMS[slot - 5]);

/** The slot at each of the 20 cells of the 5×4 grid, row by row, or -1 for an empty one. */
export const CELLS = Array.from({ length: 20 }, (_, i) => {
  const [row, col] = [Math.floor(i / 4), i % 4];
  return col === 0 ? row : col === ARM_COL[row] ? 5 + row : -1;
});
