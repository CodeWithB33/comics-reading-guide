const guides = {
  dick: {
    title: "Dick Grayson",
    text: [
      "Nightwing: Year one",
      "Nightwing: A Knight in Blüdhaven Compendium Book One",
      "Batman: The Black Mirror",
      "Nightwing Vol. 1: Leaping into the Light",
    ],
  },
  wally: {
    title: "Wally West",
    text: [
      "The Flash by Mark Waid Book One",
      "The Flash: The Return of Barry Allen",
      "The Flash: Terminal Velocity",
      "The Flash by Geoff Johns Book One",
    ],
  },
  titans: {
    title: "The Teen Titans",
    text: [
      "The New Teen Titans Vol. 1",
      " The New Teen Titans Vol. 2",
      "The New Teen Titans: The Judas Contract",
      " The New Teen Titans: The Terror of Trigon",
    ],
  },
};

const popup = document.querySelector("#pop-up");
const buttons = document.querySelectorAll(".guide-btn");
const closeBtn = document.querySelector("#closeBtn");

const contentList = (content) => {
  return content
    .map((comic) => {
      return `<li>${comic}</li>`;
    })
    .join("");
};

buttons.forEach(function (btn) {
  btn.addEventListener("click", () => {
    const guide = guides[btn.dataset.hero];

    document.getElementById("popupTitle").textContent = guide.title;
    document.getElementById("popupText").innerHTML = contentList(guide.text);
    popup.classList.add("open");
  });
});

closeBtn.addEventListener("click", () => {
  popup.classList.remove("open");
});
