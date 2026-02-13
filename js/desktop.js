const USER_NAME = "My Valentine ❤️"; // change her name
const PASSWORD = "forever";          // optional

window.onload = () => {
  const name = document.getElementById("username");
  if (name) name.innerText = USER_NAME;
};

function unlockOS() {
  const input = document.getElementById("password").value;
  if (input === PASSWORD) {
    document.getElementById("lock").style.display = "none";
  } else {
    alert("Access denied 💔");
  }
}