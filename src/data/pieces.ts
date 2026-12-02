// The seven Tetris pieces, in the order projects take them: project 1 gets I,
// project 2 gets T, and so on, wrapping after seven. Colours are CSS variables
// from global.css; all pass 4.5:1 on the paper background.
//
// `cells` draws the piece on a 4×2 grid, row by row: '1' filled, '0' empty.
export interface Piece {
  name: string;
  colour: string;
  cells: string;
}

export const pieces: Piece[] = [
  { name: 'I', colour: 'var(--t-teal)', cells: '11110000' },
  { name: 'T', colour: 'var(--t-purple)', cells: '11100100' },
  { name: 'Z', colour: 'var(--t-red)', cells: '11000110' },
  { name: 'O', colour: 'var(--t-amber)', cells: '01100110' },
  { name: 'S', colour: 'var(--t-green)', cells: '01101100' },
  { name: 'J', colour: 'var(--accent)', cells: '10001110' },
  { name: 'L', colour: 'var(--t-orange)', cells: '00101110' },
];

export const pieceFor = (index: number): Piece => pieces[index % pieces.length];
