const member = {
    name: "ISNA YAKUTA SUNGKAR",
    initial: "IY",
    username: "pnksmatter",
    password: "sehidupsekopi",
    destination: "https://sungkar-jpg.github.io/Website-isna-yakuta-s/"
};

const memberName = document.getElementById("memberName");
const initial = document.getElementById("initial");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

memberName.textContent = member.name;
initial.textContent = member.initial;

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === member.username && password === member.password) {
        message.textContent = "ACCESS GRANTED. REDIRECTING...";
        setTimeout(() => {
            window.location.href = member.destination;
        }, 500);
    } else {
        message.textContent = "INVALID USERNAME OR PASSWORD.";
    }
});
