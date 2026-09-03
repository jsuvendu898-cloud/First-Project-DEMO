let btn = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newBtn = document.querySelector("#new_btn");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector(".msg");

let turn0 = true;//turnX or turn0

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [3, 4, 5],
    [6, 7, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6]
];

const resetGame = () => {
    true0 = true;
    enable();
    msgContainer.classList.add("hide");
}

btn.forEach((btn1) => {
    btn1.addEventListener("click", () => {
        console.log("Box was clicked");
        if (turn0 === true) {
            btn1.innerText = "0";
            btn1.style.color = "darkorchid"
            turn0 = false;
        }
        else {
            btn1.innerText = "X";
            btn1.style.color = "blue";
            turn0 = true;
        }
        btn1.disabled = true;
        checkWinner();
        checkDraw();
    });
});



const disable = () => {
    for (let box of btn) {
        box.disabled = true;
    }
}

const enable = () => {
    for (let box of btn) {
        box.disabled = false;
        box.innerText = "";
     
    }
}


const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    msgContainer.classList.remove("box:hover");
    disable();
};

const checkWinner = () => {
    for (let pattern of winPattern) {
        let a = btn[pattern[0]].innerText;
        let b = btn[pattern[1]].innerText;
        let c = btn[pattern[2]].innerText;

        if (a != "" && b != "" && c != "") {
            if (a == b && b == c) {
                console.log(a + " is the winner");
                showWinner(a);
                return;
            }

        }
    }
}

const checkDraw = () => {
    let allFilled = true;

    for (let box of btn) {
        if (box.innerText === "") {
            allFilled = false;
            break;
        }
    }

    if (allFilled) {
        msg.innerText = "Game is Draw";
        msgContainer.classList.remove("hide");
    }
};


newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

