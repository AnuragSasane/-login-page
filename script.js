function togglePassword() {
    const password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("error-msg");

    // Simple login logic (for demonstration purposes)
    if (username === "admin" && password === "1234") {
        errorMsg.style.color = "green";
        errorMsg.textContent = "Login successful!";
        // Redirect or handle success here
    } else {
        errorMsg.style.color = "red";
        errorMsg.textContent = "Invalid username or password!";
    }
});
