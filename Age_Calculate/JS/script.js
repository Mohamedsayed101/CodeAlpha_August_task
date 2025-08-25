// This part that show and appear inner&&outer-spin-button number input

const inputs = document.querySelectorAll("input[type=number]");
inputs.forEach((inp) => inp.classList.remove("show-spinner"));

inputs.forEach((inp) => {
  inp.addEventListener("focus", () => {
    inp.classList.add("show-spinner");
  });

  inp.addEventListener("blur", () => {
    inp.classList.remove("show-spinner");
  });
});

// ====================================

// Logic of code with using Date object and get methods

const form = document.querySelector("form");
const ageContainer = document.querySelector(".age");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const day = Number(document.getElementById("day").value);
  const month = Number(document.getElementById("month").value);
  const year = Number(document.getElementById("year").value);

  const today = new Date();
  let birthDate = new Date(year, month - 1, day);

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  ageContainer.innerHTML = `${years} years, ${months} months, and ${days} days`;
});
