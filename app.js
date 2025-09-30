let btns = document.querySelectorAll(".btn");
let rst = document.querySelector(".rst");
let newGameBtn = document.querySelector(".ngm");
let msgBox = document.querySelector(".msgcnt");
let msg = document.querySelector(".msg");

let turnX = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.textContent === "") {
            btn.textContent = turnX ? "X" : "O";
            if(btn.textContent === "X") {
                btn.style.color = "yellow";
            } else {
                btn.style.color = "aquamarine";
            }
            turnX = !turnX;
        }

        checkWinner();
    });
});

rst.addEventListener("click", () => {
    btns.forEach((btn) => {
        btn.textContent = "";
    });
    turnX = true;
});

const checkWinner = () => {
    for(pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (btns[a].textContent && btns[a].textContent === btns[b].textContent && btns[a].textContent === btns[c].textContent) {
            showWinner(btns[a].textContent);
            return;
        }
    }
}

const disableBtns = () => {
    btns.forEach((btn) => {
        btn.disabled = true;
    });
}

const enableBtns = () => {
    btns.forEach((btn) => {
        btn.disabled = false;
    });
}

const showWinner = (winner) => {
    msg.textContent = `Congratulations! ${winner} is the winner!`;
    msgBox.classList.remove("hide");
    disableBtns();
}

newGameBtn.addEventListener("click", () => {
    btns.forEach((btn) => {
        btn.textContent = "";
    });
    turnX = true;
    msgBox.classList.add("hide");
    enableBtns();
});