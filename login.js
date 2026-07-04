function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    message.innerHTML = "";

    if (username === "" || password === "") {
        message.innerHTML = "⚠️ Please enter both username and password.";
        return;
    }

    if (username === "admin" && password === "1234") {

        message.style.color = "green";
        message.innerHTML = "✅ Login Successful! Redirecting...";

        setTimeout(() => {
            window.location.href = "page.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.innerHTML = "❌ Invalid Username or Password.";

    }
}