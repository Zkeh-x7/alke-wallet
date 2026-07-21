$(document).ready(function () {
    const validEmail = "admin@alkewallet.com";
    const validPassword = "123456";

    if (localStorage.getItem("loggedIn") === "true") {
        window.location.href = "./menu.html";
        return;
    }

    $("#loginForm").on("submit", function (event) {
        event.preventDefault();

        const form = this;
        const email = $("#email").val().trim().toLowerCase();
        const password = $("#password").val().trim();

        $("#loginMessage").empty();

        if (!form.checkValidity()) {
            event.stopPropagation();
            $(form).addClass("was-validated");
            return;
        }

        if (email === validEmail && password === validPassword) {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("userName", "Johanna Romero");

            $("#loginMessage")
                .hide()
                .html(`
                    <div class="alert alert-success">
                        Inicio de sesión correcto. Redirigiendo...
                    </div>
                `)
                .fadeIn();

            setTimeout(function () {
                window.location.href = "./menu.html";
            }, 900);
        } else {
            $("#loginMessage")
                .hide()
                .html(`
                    <div class="alert alert-danger">
                        El correo o la contraseña son incorrectos.
                    </div>
                `)
                .fadeIn();

            $("#password").val("").trigger("focus");
        }
    });
});