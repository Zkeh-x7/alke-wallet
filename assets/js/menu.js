$(document).ready(function () {
    protectPage();

    const userName =
        localStorage.getItem("userName") || "Johanna Romero";

    $("#userName").text(userName);

    updateMenuBalance();
    displayRecentTransactions();

    $("#actionCards .action-card")
        .hide()
        .each(function (index) {
            $(this)
                .delay(index * 150)
                .fadeIn(500);
        });

    $("#logoutButton").on("click", function () {
        logout();
    });
});

function updateMenuBalance() {
    $("#currentBalance").text(
        formatCurrency(getBalance())
    );
}

function displayRecentTransactions() {
    const transactions = getTransactions().slice(0, 3);
    const container = $("#recentTransactions");

    container.empty();

    if (transactions.length === 0) {
        container.html(`
            <div class="empty-state">
                Todavía no existen movimientos.
            </div>
        `);

        return;
    }

    transactions.forEach(function (transaction) {
        const isIncome = transaction.amount >= 0;
        const amountClass = isIncome
            ? "transaction-positive"
            : "transaction-negative";

        const amountSign = isIncome ? "+" : "";

        container.append(`
            <article class="transaction-item d-flex justify-content-between gap-3">
                <div>
                    <p class="fw-bold mb-1">
                        ${transaction.description}
                    </p>

                    <small class="text-secondary">
                        ${transaction.type} · ${transaction.date}
                    </small>
                </div>

                <p class="${amountClass} mb-0 text-nowrap">
                    ${amountSign}${formatCurrency(transaction.amount)}
                </p>
            </article>
        `);
    });
}