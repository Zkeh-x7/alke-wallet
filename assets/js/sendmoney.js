let selectedContact = null;

$(document).ready(function () {
    protectPage();

    updateTransferBalance();
    displayContacts(getContacts());

    $("#contactSearch").on("input", function () {
        const searchText = $(this)
            .val()
            .trim()
            .toLowerCase();

        const filteredContacts = getContacts().filter(
            function (contact) {
                return (
                    contact.name.toLowerCase().includes(searchText) ||
                    contact.bank.toLowerCase().includes(searchText) ||
                    contact.account.includes(searchText)
                );
            }
        );

        displayContacts(filteredContacts);
    });

    $("#contactResults").on(
        "click",
        ".contact-result",
        function () {
            const contactId = Number($(this).data("id"));

            selectedContact = getContacts().find(
                function (contact) {
                    return contact.id === contactId;
                }
            );

            selectContact(selectedContact);
        }
    );

    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        const form = this;

        if (!form.checkValidity()) {
            event.stopPropagation();
            $(form).addClass("was-validated");
            return;
        }

        const contacts = getContacts();

        const newContact = {
            id: Date.now(),
            name: $("#contactName").val().trim(),
            account: $("#contactAccount").val().trim(),
            bank: $("#contactBank").val()
        };

        contacts.push(newContact);
        saveContacts(contacts);

        displayContacts(contacts);
        selectContact(newContact);

        $("#contactMessage").html(`
            <div class="alert alert-success">
                Contacto agregado correctamente.
            </div>
        `);

        form.reset();
        $(form).removeClass("was-validated");

        setTimeout(function () {
            const modalElement =
                document.getElementById("contactModal");

            const modal =
                bootstrap.Modal.getInstance(modalElement);

            modal.hide();

            $("#contactMessage").empty();
        }, 800);
    });

    $("#transferForm").on("submit", function (event) {
        event.preventDefault();

        const form = this;
        const amount = Number($("#transferAmount").val());

        const description =
            $("#transferDescription").val().trim() ||
            "Transferencia enviada";

        $("#transferMessage").empty();

        if (!selectedContact) {
            showTransferMessage(
                "Debes seleccionar un contacto.",
                "warning"
            );

            return;
        }

        if (!form.checkValidity()) {
            event.stopPropagation();
            $(form).addClass("was-validated");
            return;
        }

        const currentBalance = getBalance();

        if (amount < 1000 || Number.isNaN(amount)) {
            showTransferMessage(
                "El monto mínimo de transferencia es $1.000.",
                "danger"
            );

            return;
        }

        if (amount > currentBalance) {
            showTransferMessage(
                "No tienes saldo suficiente para realizar esta transferencia.",
                "danger"
            );

            return;
        }

        const newBalance = currentBalance - amount;

        setBalance(newBalance);

        addTransaction(
            "Transferencia",
            `${description} a ${selectedContact.name}`,
            -amount
        );

        updateTransferBalance();

        showTransferMessage(
            `Transferencia realizada correctamente a ${selectedContact.name}.`,
            "success"
        );

        form.reset();
        $(form).removeClass("was-validated");

        selectedContact = null;
        $("#selectedContactId").val("");
        $("#selectedContactBox").empty();

        displayContacts(getContacts());
    });
});

function displayContacts(contacts) {
    const container = $("#contactResults");

    container.empty();

    if (contacts.length === 0) {
        container.html(`
            <div class="empty-state">
                No se encontraron contactos.
            </div>
        `);

        return;
    }

    contacts.forEach(function (contact) {
        container.append(`
            <article
                class="contact-result mb-2"
                data-id="${contact.id}"
            >
                <p class="fw-bold mb-1">
                    ${contact.name}
                </p>

                <small class="text-secondary">
                    ${contact.bank} · Cuenta ${contact.account}
                </small>
            </article>
        `);
    });
}

function selectContact(contact) {
    if (!contact) {
        return;
    }

    selectedContact = contact;

    $("#selectedContactId").val(contact.id);

    $("#selectedContactBox")
        .hide()
        .html(`
            <div class="selected-contact rounded p-3">
                <small class="text-secondary">
                    Contacto seleccionado
                </small>

                <p class="fw-bold mb-1">
                    ${contact.name}
                </p>

                <p class="small mb-0">
                    ${contact.bank} · Cuenta ${contact.account}
                </p>
            </div>
        `)
        .fadeIn();
}

function updateTransferBalance() {
    $("#transferBalance").text(
        formatCurrency(getBalance())
    );
}

function showTransferMessage(message, type) {
    $("#transferMessage")
        .hide()
        .html(`
            <div class="alert alert-${type}">
                ${message}
            </div>
        `)
        .fadeIn();
}