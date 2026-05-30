const slider = document.querySelector(".slider");
const leftButton = document.getElementById("left");
const rightButton = document.getElementById("right");

leftButton.addEventListener("click", () => {
  slider.scrollBy({ left: -slider.clientWidth, behavior: "smooth" });
});

rightButton.addEventListener("click", () => {
  slider.scrollBy({ left: slider.clientWidth, behavior: "smooth" });
});

document.querySelector(".news-cont form");
document.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent the form from submitting
  const emailInput = document.querySelector(".email-box input");
  const email = emailInput.value;
  if (email) {
    alert(`Thank you for subscribing with: ${email}`);
    emailInput.value = "";
  } else {
    alert("Please enter your email address.");
  }
});
