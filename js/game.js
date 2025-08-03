const gameBoard = document.getElementById('board');

const fn = {
    init: function () {
        const gameCells = document.getElementsByClassName('cell');
        const gameBoardStatus = Array.from(gameCells).map((cell) => {
            return {
                row: cell.dataset.row,
                col: cell.dataset.col,
                player: null

            }
        });
        const playerX = { sign: 'x' }
        const playerO = { sign: 'o' }
        let activePlayer = playerX;

        function checkGameBoardCellAvailability(cellIndex) {
            return gameBoardStatus[cellIndex].player ? false : true
        };

        function updateGameBoardStatus(cellIndex, activePlayer) {
            gameBoardStatus[cellIndex].player = activePlayer.sign;
        };

        function checkRows(playerSpots) {
            const playerRows = playerSpots.map(item => item.row)
            return (playerRows.filter(row => row === '1').length === 3 || playerRows.filter(row => row === '2').length === 3 || playerRows.filter(row => row === '3').length === 3) ? true : false
        };

        function checkColumns(playerSpots) {
            const playerCols = playerSpots.map(item => item.col)
            return (playerCols.filter(col => col === '1').length === 3 || playerCols.filter(col => col === '2').length === 3 || playerCols.filter(col => col === '3').length === 3) ? true : false
        };

        function checkDiagonals(playerSpots) {
            const leftRightDiagonal = ['1,1', '2,2', '3,3']
            const rightLeftDiagonal = ['1,3', '2,2', '3,1']

            const diagonalSpots = playerSpots.map(item => [item.row, item.col].toString(','))

            const leftRightDiagonalExists = leftRightDiagonal.every((item) => diagonalSpots.includes(item))

            const rightLeftDiagonalExists = rightLeftDiagonal.every((item => {
                return diagonalSpots.includes(item)
            }))

            return (leftRightDiagonalExists || rightLeftDiagonalExists) ? true : false
        };

        function checkFullBoard() {
            const occupiedSpots = gameBoardStatus.filter(item => item.player === null)
            return occupiedSpots.length === 0 ? true : false
        };

        function checkForWinner(activePlayer) {
            const playerSpots = gameBoardStatus.filter(cell => cell.player === activePlayer.sign)
            if (playerSpots.length >= 3) {
                return (checkRows(playerSpots) || checkColumns(playerSpots) || checkDiagonals(playerSpots)) ? true : false
            }
            return false;
        };

        function switchPlayer(currentPlayer) {
            if (currentPlayer == playerX) {
                activePlayer = playerO
            } else {
                activePlayer = playerX
            }
        }

        function updateStatusMessage(message) {
            document.getElementById('status').innerHTML = message;
        }

        function endGame(winningPlayer) {
            if (winningPlayer) {
                updateStatusMessage(`${winningPlayer.sign.toUpperCase()} wins the game!`);
                gameBoard.classList.add(`${winningPlayer.sign}-winner`, 'complete');
                document.getElementById('controls').classList.add('complete');
            } else {
                updateStatusMessage("Cat's game! No winner.");
                gameBoard.classList.add('complete');
                document.getElementById('controls').classList.add('complete');
            }
        }

        Array.from(gameCells).forEach((cell, index) => {
            cell.addEventListener('click', function handleClick(event) {
                if (checkGameBoardCellAvailability(index)) {
                    updateGameBoardStatus(index, activePlayer);
                    cell.classList.add(`${activePlayer.sign}-cell`);
                    updateStatusMessage('');

                    if (checkForWinner(activePlayer) || checkFullBoard() === true) {
                        if (checkFullBoard() === true) {
                            endGame();
                        } else {
                            endGame(activePlayer);
                        }
                    } else {
                        switchPlayer(activePlayer)
                    }

                } else {
                    updateStatusMessage('Please pick an empty square')
                }


            });
        })
    },
};

if (gameBoard) {
    fn.init();
}