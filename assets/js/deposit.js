$(document).ready(function () {
    protectPage();
    updateDepositBalance();

    $("#depositForm").on("submit", function (event) {
        event.preventDefault();

        const form = this;
        const amount = Number($("#depositAmount").val());

        const description =
            $("#depositDescription").val().trim() ||
            "Depósito de dinero";

        $("#depositMessage").empty();

        if (!form.checkValidity()) {
            event.stopPropagation();
            $(form).addClass("was-validated");
            return;
        }

        if (amount < 1000 || Number.isNaN(amount)) {
            showDepositMessage(
                "El monto debe ser igual o superior a $1.000.",
                "danger"
            );

            return;
        }

        // Actualiza el saldo disponible y registra el depósito en el historial.
        const currentBalance = getBalance();
        const newBalance = currentBalance + amount;

        setBalance(newBalance);

        addTransaction(
            "Depósito",
            description,
            amount
        );

        updateDepositBalance();

        showDepositMessage(
            `Depósito realizado correctamente. Nuevo saldo: ${formatCurrency(newBalance)}.`,
            "success"
        );

        form.reset();
        $(form).removeClass("was-validated");
    });
});

function updateDepositBalance() {
    $("#depositBalance").text(
        formatCurrency(getBalance())
    );
}

function showDepositMessage(message, type) {
    $("#depositMessage")
        .hide()
        .html(`
            <div class="alert alert-${type}">
                ${message}
            </div>
        `)
        .fadeIn();
}