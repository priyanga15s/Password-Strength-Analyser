function checkPassword() {
    let password = document.getElementById("password").value;

    let score = 0;

    let hasLength = password.length >= 8;
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[@$!%*?&]/.test(password);

    if (hasLength) score++;
    if (hasUpper) score++;
    if (hasLower) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    let fill = document.getElementById("strength-fill");
    let status = document.getElementById("status");

    let percent = (score / 5) * 100;
    fill.style.width = percent + "%";

    // Feedback system
    let feedback = [];

    if (!hasLength) feedback.push("Use at least 8 characters");
    if (!hasUpper) feedback.push("Add uppercase letter (A-Z)");
    if (!hasLower) feedback.push("Add lowercase letter (a-z)");
    if (!hasNumber) feedback.push("Include a number (0-9)");
    if (!hasSpecial) feedback.push("Add special character (@$!%*?&)");

    if (password.length === 0) {
        status.innerText = "";
        fill.style.width = "0%";
        return;
    }

    if (score <= 2) {
        fill.style.background = "red";
        status.innerText = "Weak 🔴\n" + feedback.join(", ");
    } else if (score <= 4) {
        fill.style.background = "orange";
        status.innerText = "Medium 🟠\n" + feedback.join(", ");
    } else {
        fill.style.background = "#00ff9f";
        status.innerText = "Strong 🟢";
    }

    // Criteria highlight
    document.getElementById("c1").classList.toggle("active", hasLength);
    document.getElementById("c2").classList.toggle("active", hasUpper);
    document.getElementById("c3").classList.toggle("active", hasLower);
    document.getElementById("c4").classList.toggle("active", hasNumber);
    document.getElementById("c5").classList.toggle("active", hasSpecial);
}

// Show/Hide Password
function togglePassword() {
    let input = document.getElementById("password");
    let eye = document.getElementById("eye");

    if (input.type === "password") {
        input.type = "text";
        eye.innerText = "🙈";
    } else {
        input.type = "password";
        eye.innerText = "👁️";
    }
}