const reset = document.querySelector('#reset');
const music = new Audio("images/music.mp3");
const ting = new Audio("images/ting.mp3");
const gameover = new Audio("images/gameover.mp3");
const volume = document.getElementById("volume");
const volumeIcon = document.getElementById("volumeIcon");





let turn = "X";
let isgameover = false;

// Start background music
music.loop = true;
music.volume = 0.5;
music.play();

volume.addEventListener("click", () => {
  if (music.muted) {
    music.muted = false;
    volumeIcon.src = "images/volume.png";
  } else {
    music.muted = true;
    volumeIcon.src = "images/mute.png";
  }
});

// Change turn
const changeturn = () => {
  return turn === "X" ? "O" : "X";
};

// Function to check for a win
const checkWin = () => {
  const boxtexts = document.querySelectorAll(".box");
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  wins.forEach((e) => {
    if (
      boxtexts[e[0]].innerText === boxtexts[e[1]].innerText &&
      boxtexts[e[1]].innerText === boxtexts[e[2]].innerText &&
      boxtexts[e[0]].innerText !== ""
    ) {
      document.getElementById("winner").innerText = boxtexts[e[0]].innerText + " won";
      isgameover = true;
      gameover.play();

      // Show dancing teddy and winner text
      const gif = document.getElementById("giffy");
      gif.classList.remove("hidden");
      gif.classList.add("animate-bounce");

      document.getElementById("winner").classList.remove("hidden");
    }
  });
};

// Handle box clicks
let boxes = document.querySelectorAll(".box");
boxes.forEach((element) => {
  element.addEventListener("click", () => {
    if (element.innerText === "" && !isgameover) {
      element.innerText = turn;
      ting.play();
      checkWin();
      if (!isgameover) {
        turn = changeturn();
        document.getElementById("player").innerText = turn;
      }
    }
  });
});

// Handle reset
reset.addEventListener("click", () => {
  const boxtexts = document.querySelectorAll(".box");
  boxtexts.forEach((box) => {
    box.innerText = "";
  });
  turn = "X";
  isgameover = false;
  document.getElementById("player").innerText = turn;

  // Hide gif and winner text
  document.getElementById("giffy").classList.add("hidden");
  document.getElementById("winner").classList.add("hidden");
});
