const ADMIN_PIN = "1234";
const ORDER_STORAGE_KEY = "bellaBitesOrders";

const loginScreen = document.getElementById("loginScreen");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const ordersTable = document.getElementById("ordersTable");

function getOrders() {
    try {
        return JSON.parse(
            localStorage.getItem(ORDER_STORAGE_KEY) || "[]"
        );
    } catch {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem(
        ORDER_STORAGE_KEY,
        JSON.stringify(orders)
    );
}

function showDashboard() {
    loginScreen.classList.add("hidden");
    dashboard.classList.remove("hidden");
    renderDashboard();
}

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredPin = document.getElementById("adminPin").value;

    if (enteredPin === ADMIN_PIN) {
        sessionStorage.setItem("bellaAdminLoggedIn", "true");
        loginError.textContent = "";
        showDashboard();
    } else {
        loginError.textContent = "Incorrect PIN. Try again.";
    }
});

document.getElementById("logoutBtn").addEventListener("click", function() {
    sessionStorage.removeItem("bellaAdminLoggedIn");
    dashboard.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    document.getElementById("adminPin").value = "";
});

document.getElementById("refreshBtn").addEventListener("click", renderDashboard);

function renderDashboard() {
    const orders = getOrders();

    const pending = orders.filter(order => order.status === "Pending").length;
    const completed = orders.filter(order => order.status === "Delivered").length;

    const sales = orders
        .filter(order => order.status === "Delivered")
        .reduce((sum, order) => sum + Number(order.total || 0), 0);

    document.getElementById("totalOrders").textContent = orders.length;
    document.getElementById("pendingOrders").textContent = pending;
    document.getElementById("completedOrders").textContent = completed;
    document.getElementById("totalSales").textContent =
        "Rs. " + sales.toLocaleString("en-PK");

    if (orders.length === 0) {
        ordersTable.innerHTML = `
            <tr>
                <td colspan="8" class="empty-orders">
                    No orders yet. Customer orders will appear here.
                </td>
            </tr>
        `;
        return;
    }

    ordersTable.innerHTML = "";

    orders.slice().reverse().forEach(order => {
        const row = document.createElement("tr");

        const values = [
            "#" + order.id,
            order.customerName,
            order.customerPhone,
            order.customerAddress,
            order.items,
            "Rs. " + Number(order.total || 0).toLocaleString("en-PK")
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");

        ["Pending", "Preparing", "Ready", "Delivered"].forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            option.selected = order.status === status;
            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", function() {
            updateOrderStatus(order.id, statusSelect.value);
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteOrder(order.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        ordersTable.appendChild(row);
    });
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();

    const updatedOrders = orders.map(order => {
        if (String(order.id) === String(orderId)) {
            return { ...order, status: newStatus };
        }
        return order;
    });

    saveOrders(updatedOrders);
    renderDashboard();
}

function deleteOrder(orderId) {
    const confirmed = confirm("Are you sure you want to delete this order?");

    if (!confirmed) return;

    const updatedOrders = getOrders().filter(
        order => String(order.id) !== String(orderId)
    );

    saveOrders(updatedOrders);
    renderDashboard();
}

if (sessionStorage.getItem("bellaAdminLoggedIn") === "true") {
    showDashboard();
}