const API = "http://localhost:5001/api";


async function request(path, body) {

    const response = await fetch(API + path, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}


// ==============================
// SIGNUP
// ==============================

async function signup() {

    try {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;


        if (!name || !email || !password) {

            document.getElementById("msg").textContent =
                "Please fill all fields";

            return;
        }


        const data = await request("/auth/signup", {
            name: name,
            email: email,
            password: password
        });


        // Save token
        localStorage.setItem("token", data.token);

        // Save logged-in user
        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );


        document.getElementById("msg").textContent =
            "Account created successfully!";


        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);


    } catch (error) {

        document.getElementById("msg").textContent =
            error.message;

    }

}


// ==============================
// LOGIN
// ==============================

async function login() {

    try {

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;


        if (!email || !password) {

            document.getElementById("msg").textContent =
                "Please enter email and password";

            return;
        }


        const data = await request("/auth/login", {
            email: email,
            password: password
        });


        // Save token
        localStorage.setItem("token", data.token);

        // Save logged-in user
        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );


        window.location.href = "index.html";


    } catch (error) {

        document.getElementById("msg").textContent =
            error.message;

    }

}