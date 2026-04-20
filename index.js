let ans = 'APPLE';

const Enter = document.getElementById('enter-key');
const Backspace = document.getElementById('backspace-key');
const keysDiv = document.getElementsByClassName('key');

for (let i = 0; i < keysDiv.length; i++) {
    keysDiv[i].addEventListener('click', () => cellAppend(keysDiv[i].textContent));
}

Enter.addEventListener('click', finishRow);
Backspace.addEventListener('click', deleteLetter);

const rows = [];
const cells = [[], [], [], [], [], []];
for (let i = 0; i < 6; i++) {
    const row = document.getElementById(`Row${i + 1}`);
    rows.push(row);
    for (let j = 0; j < 5; j++) {
        const cell = row.children[j];
        cells[i].push(cell);
        cell.addEventListener('input', (e) => {
            const c = e.target;
            if (c.value.length > 1) {
                c.value = c.value.slice(0, 1);
            }
            if (c.value.length === 1) {
                c.value = c.value.toUpperCase();
                if (cells[rows.indexOf(currentRow)].indexOf(c) < 4) {
                    setActiveCell(cells[rows.indexOf(currentRow)][cells[rows.indexOf(currentRow)].indexOf(c) + 1]);
                }
            }
        });
        cell.addEventListener('keydown', (e) => {
            const c = e.key;
            if (c === 'Enter') {
                finishRow();
            } else if (c === 'Backspace') {
                deleteLetter();
            }
        });
    }
}



let currentRow = rows[0];
let currentCell = cells[0][0];

function setActiveRow(row) {
    if (currentCell !== undefined) currentCell.disabled = true;
    currentRow = row;
    for (let i = 0; i < 5; i++) {
        cells[rows.indexOf(currentRow)][i].style.backgroundColor = 'white';
    }
    setActiveCell(cells[rows.indexOf(currentRow)][0]);
}

function setActiveCell(cell) {
    currentCell = cell;
    currentCell.disabled = false;
    // ensure physical keyboard sends its input to the active cell
    try {
        currentCell.focus();
        if (typeof currentCell.select === 'function') currentCell.select();
    } catch (e) {
        // focus may fail in some contexts; ignore silently
    }
}

function cellAppend(letter) {
    currentCell.value = letter;
    if (cells[rows.indexOf(currentRow)].indexOf(currentCell) < 4) {
        setActiveCell(cells[rows.indexOf(currentRow)][cells[rows.indexOf(currentRow)].indexOf(currentCell) + 1]);
    } else {
        finishRow();
    }
}

function deleteLetter() {
    if (currentCell.value === '') {
        if (cells[rows.indexOf(currentRow)].indexOf(currentCell) > 0) {
            setActiveCell(cells[rows.indexOf(currentRow)][cells[rows.indexOf(currentRow)].indexOf(currentCell) - 1]);
        }
    } else {
        currentCell.value = '';
    }
}

function finishRow() {
    const guess = cells[rows.indexOf(currentRow)].map(cell => cell.value).join('');
    if (guess.length < 5) {
        alert('Not enough letters!');
        return;
    }
    checkGuess(guess);
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
async function checkGuess(guess) {
    for (let i = 0; i < 5; i++) {
        let cell = cells[rows.indexOf(currentRow)][i];
        let key = keysDiv[Array.from(keysDiv).findIndex(key => key.textContent === guess[i])];
        if (guess[i] === ans[i]) {
            cell.style.backgroundColor = 'green';
            cell.style.color = 'white';
            key.style.backgroundColor = 'green';
        } else if (ans.includes(guess[i])) {
            cell.style.backgroundColor = 'rgb(240, 220, 0)';
            cell.style.color = 'white';
            if (key.style.backgroundColor !== "green") {
                key.style.backgroundColor = 'rgb(240, 220, 0)';
            }
        } else {
            cell.style.backgroundColor = 'rgba(170, 170, 170, 1)';
            if (key.style.backgroundColor !== "green") {
                key.style.backgroundColor = 'rgba(120, 120, 120, 1)';
            }
        }
        await sleep(200);
    }
    if (guess === ans) {
        alert('Congratulations! You guessed the word!');
        finishGame();
        return;
    }
    if (rows.indexOf(currentRow) < 5) {
        setActiveRow(rows[rows.indexOf(currentRow) + 1]);
    }
    else {
        alert(`Game over! The word was ${ans}.`);
        finishGame();
    }
}

function finishGame() {
    alert('Want to play again? Refresh the page to start a new game!');
}

function startGame() {
    setActiveRow(rows[0]);
}
startGame();