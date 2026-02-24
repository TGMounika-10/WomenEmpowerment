function goToSignup() {
    window.location.href = "signup.html";
}

function signup() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let gender = document.getElementById("gender").value;
    let msg = document.getElementById("msg");

    if (name === "" || email === "" || password === "" || gender === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields";
        return;
    }

    if (gender !== "Female") {
        msg.style.color = "red";
        msg.innerText = "Only Women can Signup 💜";
        return;
    }

    // Save user
    localStorage.setItem("user", JSON.stringify({ name, email, password }));

    msg.style.color = "green";
    msg.innerText = "Signup successful! Redirecting...";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
}

function login() {

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let msg = document.getElementById("loginMsg");

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        msg.style.color = "red";
        msg.innerText = "No account found. Please signup.";
        return;
    }

    if (email === user.email && password === user.password) {

        msg.style.color = "green";
        msg.innerText = "Login Successful! Welcome " + user.name + " 💜";

        // Redirect to dashboard/home
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);

    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid Email or Password";
    }
}