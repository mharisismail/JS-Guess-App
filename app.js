function check() {
  const randomNumber = Math.floor(Math.random() * 12) + 1;
  const input = document.querySelector("#Usernumber");
  const para = document.querySelector("#Para");
  const userNumber = parseInt(input.value);

  if (userNumber === randomNumber) {
    para.innerHTML = "You Won";
  } else {
    para.innerHTML = "You Lose ";
  }
  input.value =  "";
}
