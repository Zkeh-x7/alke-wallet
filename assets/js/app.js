// Saldo inicial de la aplicación.
const INITIAL_BALANCE = 500000;

/**
 * Inicializa la información principal de Alke Wallet.
 * Solo crea los datos cuando todavía no existen.
 */
function initializeWallet() {
    if (localStorage.getItem("balance") === null) {
        localStorage.setItem("balance", INITIAL_BALANCE);
    }

    if (localStorage.getItem("transactions") === null) {
        const initialTransactions = [
            {
                id: Date.now(),
                type: "Depósito",
                description: "Saldo inicial",
                amount: INITIAL_BALANCE,
                date: new Date().toLocaleString("es-CL")
            }
        ];

        localStorage.setItem(
            "transactions",
            JSON.stringify(initialTransactions)
        );
    }

    if (localStorage.getItem("contacts") === null) {
        const initialContacts = [
            {
                id: 1,
                name: "Camila González",
                account: "123456789",
                bank: "Banco Estado"
            },
            {
                id: 2,
                name: "Diego Martínez",
                account: "987654321",
                bank: "Banco de Chile"
            },
            {
                id: 3,
                name: "Valentina Soto",
                account: "456789123",
                bank: "Santander"
            }
        ];

        localStorage.setItem(
            "contacts",
            JSON.stringify(initialContacts)
        );
    }
}

/**
 * Obtiene el saldo guardado.
 */
function getBalance() {
    const balance = Number(localStorage.getItem("balance"));

    return Number.isNaN(balance) ? 0 : balance;
}

/**
 * Guarda un nuevo saldo.
 */
function setBalance(newBalance) {
    localStorage.setItem("balance", newBalance);
}

/**
 * Formatea un número como moneda chilena.
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0
    }).format(amount);
}

/**
 * Obtiene el historial de transacciones.
 */
function getTransactions() {
    try {
        return JSON.parse(
            localStorage.getItem("transactions")
        ) || [];
    } catch (error) {
        console.error("No fue posible leer las transacciones:", error);
        return [];
    }
}

/**
 * Agrega una transacción al historial.
 */
function addTransaction(type, description, amount) {
    const transactions = getTransactions();

    const newTransaction = {
        id: Date.now(),
        type,
        description,
        amount,
        date: new Date().toLocaleString("es-CL")
    };

    transactions.unshift(newTransaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

/**
 * Obtiene los contactos guardados.
 */
function getContacts() {
    try {
        return JSON.parse(
            localStorage.getItem("contacts")
        ) || [];
    } catch (error) {
        console.error("No fue posible leer los contactos:", error);
        return [];
    }
}

/**
 * Guarda la lista de contactos.
 */
function saveContacts(contacts) {
    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );
}

/**
 * Comprueba que el usuario haya iniciado sesión.
 */
function protectPage() {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {
        window.location.href = "./login.html";
    }
}

/**
 * Cierra la sesión.
 */
function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userName");

    window.location.href = "./login.html";
}

initializeWallet();