// Constants
const ROWS = 10;
const COLS = 10;
const WORLD_WIDTH = 500;
const WORLD_HEIGHT = 500;
const BORDER = 10;

// Create the Stage
const stage = new Konva.Stage({
    container: 'container', // ID of the container div
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT
});

// Create a Layer
const layer = new Konva.Layer();

// Create the outer square
const square = new Konva.Rect({
    x: BORDER,
    y: BORDER,
    width: WORLD_WIDTH - 2 * BORDER,
    height: WORLD_HEIGHT - 2 * BORDER,
    fill: 'white',
    stroke: 'black',
    strokeWidth: 1
});

layer.add(square);

/**
 * Generates an m x n grid of '1's (land) and '0's (water).
 *
 * @param {number} rows - Number of rows
 * @param {number} cols - Number of columns
 * @param {number} landProb - Probability of a cell being land ('1'), between 0.0 and 1.0
 * @returns {string[][]}
 */
function generateIslandGrid(rows, cols, landProb = 0.4) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => (Math.random() < landProb ? "1" : "0"))
  );
}

// Generate a 10x10 grid with ~40% land
const grid = generateIslandGrid(10, 10, 0.4);

/**
 * Create 10 by 10 grid of squares inside the outer square.
 * If grid is 1, fill the corresponding square with green else blue.
*/
const cellSize = square.width() / COLS;
for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
        layer.add(new Konva.Rect({
            x: square.x() + col * cellSize,
            y: square.y() + row * cellSize,
            width: cellSize,
            height: cellSize,
            fill: grid[row][col] === '1' ? 'green' : 'blue',
            stroke: 'black',
            strokeWidth: 1
        }));
    }
}

stage.add(layer);

// Count the number of islands in the grid
let islandCount = 0;
const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));

function visitIsland(row, col) {
    if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return;
    if (visited[row][col] || grid[row][col] !== '1') return;

    visited[row][col] = true;
    visitIsland(row - 1, col);
    visitIsland(row + 1, col);
    visitIsland(row, col - 1);
    visitIsland(row, col + 1);
}

for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
        if (grid[row][col] === '1' && !visited[row][col]) {
            islandCount++;
            visitIsland(row, col);
        }
    }
}

// Add the island count to the div with id 'island-count'
document.getElementById('island-count').textContent = `Number of islands: ${islandCount}`;
