const displayBoard = document.querySelector('#gameboard')
const displayResult = document.querySelector('#result')
const playAgainBtn = document.querySelector('#playAgainBtn')

const gameboard = (() => {
    const board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ]
    const getBoard = () => board
    const setCell = (x, y, mark) => {
        board[x][y] = mark
    }
    const resetBoard = () => {
        for (let i = 0; i < 3; i++) {
            for (let k = 0; k < 3; k++) {
                board[i][k] = ""
            }
        }
    }
    return { getBoard, setCell, resetBoard }
})()

const gameController = (() => {
    let currentMark = 'X'
    const winConditions = [
    // Rows
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    // Columns
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    // Diagonals
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
    ];
    const toggleMark = () => {
        currentMark = (currentMark === 'X') ? 'O' : 'X'
    }
    const checkWin = (mark) => {
        const board = gameboard.getBoard()
        return winConditions.some(condition => {
            return condition.every(([x, y]) => {
                return board[x][y] === mark
            })
        })
    }
    const checkTie = () => {
        const board = gameboard.getBoard()
        return board.every((row) => {
            return row.every(cell => cell != "")
        })
    }
    const playTurn = (x, y) => {
        const board = gameboard.getBoard()
        if (board[x][y] === "") {
            gameboard.setCell(x, y, currentMark)
        } else {
            return
        }
        if (checkWin(currentMark)) {
            display.handleWin()
            currentMark = 'X'
        } else if (checkTie()) {
            display.handleTie()
            currentMark = 'X'
        }
         else {
            toggleMark()
        }
    }
    const getCurrentMark = () => currentMark
    return { playTurn, getCurrentMark }
})()

const display = (() => {
    const renderBoard = () => {
        const board = gameboard.getBoard()
        for (child of displayBoard.children) {
            let id = child.id
            child.textContent = board[id[0]][id[1]]
        }
    }
    const handleMove = (e) => {
        const id = e.target.id
        gameController.playTurn(id[0], id[1])
        renderBoard()
    }
    const handleWin = () => {
        displayResult.textContent = `${gameController.getCurrentMark()} won`
        playAgainBtn.classList.remove("invisible")
        displayBoard.classList.add('disabled')
    }
    const handleTie = () => {
        displayResult.textContent = "Tie"
        playAgainBtn.classList.remove("invisible")
        displayBoard.classList.add('disabled')
    }
    return { handleMove, handleWin, handleTie, renderBoard }
})()

displayBoard.addEventListener('click', (e) => display.handleMove(e))

playAgainBtn.addEventListener('click', () => {
    gameboard.resetBoard()
    display.renderBoard()
    playAgainBtn.classList.add("invisible")
    displayResult.textContent = ''
    displayBoard.classList.remove("disabled")
})