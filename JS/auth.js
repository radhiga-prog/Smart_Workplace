// Register Function

function register(event) {

    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    window.location.href = "login.html";
}


// Login Function

function login(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function(item) {

        return item.email === email &&
               item.password === password;

    });

    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        alert("Login successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password!");

    }

}
