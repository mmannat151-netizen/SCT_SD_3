const grid = document.getElementById("sudoku-grid");

// Create 9x9 Grid
for (let i = 0; i < 81; i++) {
    let input = document.createElement("input");
    input.setAttribute("maxlength", "1");
    input.setAttribute("type", "number");
    input.setAttribute("min", "1");
    input.setAttribute("max", "9");
    grid.appendChild(input);
}

function getBoard() {
    const inputs = document.querySelectorAll("#sudoku-grid input");
    let board = [];

    for (let i = 0; i < 9; i++) {
        board.push([]);
        for (let j = 0; j < 9; j++) {
            let value = inputs[i * 9 + j].value;
            board[i][j] = value === "" ? 0 : parseInt(value);
        }
    }

    return board;
}

function displayBoard(board) {
    const inputs = document.querySelectorAll("#sudoku-grid input");

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            inputs[i * 9 + j].value = board[i][j];
        }
    }
}

function isValid(board, row, col, num) {

    for (let x = 0; x < 9; x++) {
        if (board[row][x] === num)
            return false;
    }

    for (let x = 0; x < 9; x++) {
        if (board[x][col] === num)
            return false;
    }

    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num)
                return false;
        }
    }

    return true;
}

function solve(board) {

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                for (let num = 1; num <= 9; num++) {

                    if (isValid(board, row, col, num)) {

                        board[row][col] = num;

                        if (solve(board))
                            return true;

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

function solveSudoku() {

    let board = getBoard();

    if (solve(board)) {
        displayBoard(board);
        alert("Sudoku Solved!");
    } else {
        alert("No Solution Found!");
    }
}

function clearGrid() {

    document.querySelectorAll("#sudoku-grid input").forEach(input => {
        input.value = "";
    });
}