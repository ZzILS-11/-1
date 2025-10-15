document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !message) {
        alert("Заполните все поля!");
    } else {
        alert("Заявка отправлена!");
        this.reset();
    }
});

const btn = document.createElement("button");
btn.textContent = "🌙";
btn.className = "theme-toggle";
document.querySelector("header").appendChild(btn);

btn.onclick = () => {
    document.body.classList.toggle("dark");
    btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};