$(document).ready(function () {
    protectPage();

    $("#transactionsBalance").text(
        formatCurrency(getBalance())
    );

    displayTransactions(getTransactions());

    $("#transactionSearch").on("input", filterTransactions);
    $("#transactionFilter").on("change", filterTransactions);
});

// Filtra las transacciones según el texto ingresado y el tipo seleccionado.
function filterTransactions() {
    
    const searchText = $("#transactionSearch")
        .val()
        .trim()
        .toLowerCase();

    const filterValue = $("#transactionFilter").val();

    const filteredTransactions = getTransactions().filter(
        function (transaction) {
            const matchesText =
                transaction.description
                    .toLowerCase()
                    .includes(searchText) ||
                transaction.type
                    .toLowerCase()
                    .includes(searchText);

            let matchesType = true;

            if (filterValue === "deposit") {
                matchesType = transaction.amount >= 0;
            }

            if (filterValue === "transfer") {
                matchesType = transaction.amount < 0;
            }

            return matchesText && matchesType;
        }
    );

    displayTransactions(filteredTransactions);
}

function displayTransactions(transactions) {
    const container = $("#transactionsList");

    container.empty();

    if (transactions.length === 0) {
        container.html(`
            <div class="empty-state">
                No se encontraron movimientos.
            </div>
        `);

        return;
    }

    let tableContent = `
        <table class="table table-hover align-middle">
            <thead class="table-light">
                <tr>
                    <th>Descripción</th>
                    <th>Tipo</th>
                    <th>Fecha</th>
                    <th class="text-end">Monto</th>
                </tr>
            </thead>

            <tbody>
    `;

    transactions.forEach(function (transaction) {
        const isIncome = transaction.amount >= 0;

        const amountClass = isIncome
            ? "transaction-positive"
            : "transaction-negative";

        const amountSign = isIncome ? "+" : "";

        tableContent += `
            <tr>
                <td>
                    <strong>
                        ${transaction.description}
                    </strong>
                </td>

                <td>
                    ${transaction.type}
                </td>

                <td>
                    ${transaction.date}
                </td>

                <td class="text-end ${amountClass}">
                    ${amountSign}${formatCurrency(transaction.amount)}
                </td>
            </tr>
        `;
    });

    tableContent += `
            </tbody>
        </table>
    `;

    container
        .hide()
        .html(tableContent)
        .fadeIn(350);
}