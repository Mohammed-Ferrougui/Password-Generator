const btnGenerator = document.getElementById("btnGenerator");
const copyBtn = document.querySelector(".copy-btn");

btnGenerator.addEventListener("click", generatePassword);

function generatePassword() {
  const composants =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-+={}[]<>?,./|~`";
  let password = "";
  for (let i = 0; i < 12; i++) {
    password += composants.charAt(
      Math.floor(Math.random() * composants.length),
    );
  }
  document.getElementById("input").value = password;
  document.getElementById("input").type = "text";
}

copyBtn.addEventListener("click", (e) => {
  const passwordInput = document.getElementById("input");
  passwordInput.select();
  passwordInput.setSelectionRange(0, 99999); // For mobile devices
  navigator.clipboard.writeText(passwordInput.value);
  showCopySuccess(copyBtn);
});

function showCopySuccess(element) {
  element.classList.remove("far", "fa-copy");
  element.classList.add("fas", "fa-check");
  element.style.color = "#48bb78";

  setTimeout(() => {
    element.classList.remove("fas", "fa-check");
    element.classList.add("far", "fa-copy");
    element.style.color = "";
  }, 1500);
}
