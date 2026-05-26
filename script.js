const words = [
  "Web Developer",
  "Java Learner",
  "Cloud Learner",
  "Future Full Stack Developer",
];

let index = 0;

const typing = document.getElementById("typing");

setInterval(() => {
  index++;

  if (index >= words.length) {
    index = 0;
  }

  typing.textContent = words[index];
}, 2000);

const hamburger = document.getElementById("hamburger");

const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
