# Sudoku Solver

## Project Description
Sudoku Solver is a simple web application developed using **HTML, CSS, and JavaScript**. It allows users to enter an unsolved Sudoku puzzle and automatically solves it using the **Backtracking Algorithm**.

This project demonstrates the use of JavaScript algorithms, DOM manipulation, and user interaction in a web application.

---

## Features

- 9×9 Sudoku input grid
- Enter Sudoku puzzle manually
- Automatic puzzle solving
- Uses Backtracking Algorithm
- Clear button to reset the grid
- Simple and responsive user interface

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

---

## Project Structure

```
Sudoku-Solver/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How to Run the Project

1. Download or clone the project.
2. Open the project folder.
3. Double-click **index.html** or open it in any modern web browser.
4. Enter the Sudoku puzzle numbers.
5. Click the **Solve** button to solve the puzzle.
6. Click **Clear** to reset the board.

---

## Algorithm Used

The project uses the **Backtracking Algorithm**.

### Steps:
1. Find an empty cell.
2. Try numbers from 1 to 9.
3. Check whether the number is valid according to Sudoku rules.
4. If valid, place the number.
5. Repeat recursively for the next empty cell.
6. If no number works, backtrack and try another number.
7. Continue until the puzzle is solved.

---

## Sudoku Rules

- Each row must contain numbers 1–9 without repetition.
- Each column must contain numbers 1–9 without repetition.
- Each 3×3 sub-grid must contain numbers 1–9 without repetition.

---

## Future Improvements

- Generate random Sudoku puzzles
- Multiple difficulty levels
- Dark mode
- Timer
- Hint system
- Error highlighting
- Mobile-friendly responsive design

---

## Advantages

- Fast puzzle solving
- Easy to use
- Lightweight
- Beginner-friendly code
- No external libraries required

---

## Applications

- Educational projects
- Learning JavaScript algorithms
- Sudoku practice
- Web development mini projects

---

## Author

**Name:** Your Name

**Course:** B.Tech / BCA / MCA

**Project:** Sudoku Solver using HTML, CSS & JavaScript

---

## License

This project is developed for educational purposes and can be freely modified and used for learning.