let currentOrder = [];
let totalOrderCount = 0;
let totalOrderAmount = 0;
let lastConfirmedOrder = null;
let cart = [
    { name: "chicken burger", qty: 2, price: 850 },
    { name: "french fries", qty: 1, price: 450 },
    { name: "coca cola", qty: 2, price: 200 }
];

function btnLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log(username);
    console.log(password);

    if (username === "admin" && password === "admin00") {
        window.location.assign("homepage.html");
    } else {
        alert("Invalid Username or Password");
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
    }
}

function switchTab(tab) {
    const Menuview = document.getElementById("menu-view");
    const Orderview = document.getElementById("orders-view");
    const Reportsview = document.getElementById("reports-view");
    const Settingview = document.getElementById("settings-view");

    const MenuForm = document.getElementById("nav-menu");
    const OrdersTable = document.getElementById("nav-orders");
    const NavReports = document.getElementById("nav-reports");
    const NavSettings = document.getElementById("nav-settings");

    if (Menuview) Menuview.style.display = "none";
    if (Orderview) Orderview.style.display = "none";
    if (Reportsview) Reportsview.style.display = "none";
    if (Settingview) Settingview.style.display = "none";

    if (MenuForm) MenuForm.classList.remove("active-nav");
    if (OrdersTable) OrdersTable.classList.remove("active-nav");
    if (NavReports) NavReports.classList.remove("active-nav");
    if (NavSettings) NavSettings.classList.remove("active-nav");

    if (tab === "menu") {
        if (Menuview) Menuview.style.display = "block";
        if (MenuForm) MenuForm.classList.add("active-nav");
    } else if (tab === "orders") {
        if (Orderview) Orderview.style.display = "block";
        if (OrdersTable) OrdersTable.classList.add("active-nav");
        renderOrderTable();
    } else if (tab === "reports") {
        if (Reportsview) Reportsview.style.display = "block";
        if (NavReports) NavReports.classList.add("active-nav");
        updateReports();
    } else if (tab === "settings") {
        if (Settingview) Settingview.style.display = "block";
        if (NavSettings) NavSettings.classList.add("active-nav");
    }
}

function addBurgerToOrder(name, price) {
    let foundIndex = -1;

    for (let i = 0; i < currentOrder.length; i++) {
        if (currentOrder[i].name === name && currentOrder[i].price === price) {
            foundIndex = i;
            break;
        }
    }

    if (foundIndex !== -1) {
        currentOrder[foundIndex].qty = currentOrder[foundIndex].qty + 1;
    } else {
        currentOrder.push({ name: name, price: price, qty: 1, note: "" });
    }

    updateBadge();
    alert(name + "added to order!");
}

function updateBadge() {
    const badge = document.getElementById("order-badge");
    if (!badge) return;

    let totalQty = 0;
    for (let i = 0; i < currentOrder.length; i++) {
        totalQty = totalQty + currentOrder[i].qty;
    }
    badge.innerText = totalQty;
}

function renderOrderTable() {
    const tbody = document.getElementById("orders-tbody");
    const totalEl = document.getElementById("order-total");
    if (!tbody || !totalEl) return;

    tbody.innerHTML = "";
    let newTotal = 0;

    if (currentOrder.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No items added yet. Click an item in Menu.</td></tr>`;
        totalEl.innerText = "0.00";
        return;
    }

    for (let i = 0; i < currentOrder.length; i++) {
        const item = currentOrder[i];
        const subtotal = item.price * item.qty;
        newTotal = newTotal + subtotal;

        const noteHtml = item.note
            ? `<div style="font-size: 12px; color: #555; margin-top: 3px;">Note: ${item.note}</div>`
            : "";

        const tr = document.createElement("tr");
        tr.innerHTML = `<td>
                <div>${item.name}</div>
                ${noteHtml}
            </td>
            <td>${item.price.toFixed(2)}</td>
            <td>
                <button type="button" class="qty-btn" onclick="updateQty(${i}, -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" onclick="updateQty(${i}, 1)">+</button>
            </td>
            <td>${subtotal.toFixed(2)}</td>
            <td>
                <button type="button" class="remove-btn" onclick="deleteOrderItem(${i})">Remove</button>
                <button type="button" class="note-btn" onclick="editNote(${i})">Note</button>
            </td>
        `;
        tbody.appendChild(tr);
    }
    totalEl.innerText = newTotal.toFixed(2);
}


function deleteOrderItem(index) {
    currentOrder.splice(index, 1);
    updateBadge();
    renderOrderTable();
}


function editNote(index) {
    const currentNote = currentOrder[index].note || "";
    const updateNote = prompt("Enter note for " + currentOrder[index].name + ":", currentNote);

    if (updateNote !== null) {
        currentOrder[index].note = updateNote.trim();
        renderOrderTable();
    }
}

function updateQty(index, delta) {
    currentOrder[index].qty = currentOrder[index].qty + delta;

    if (currentOrder[index].qty <= 0) {
        currentOrder.splice(index, 1);
    }
    updateBadge();
    renderOrderTable();
}

function fillBill(order) {
    if (!order) return;

    const billNo = document.getElementById("bill-no");
    const billDate = document.getElementById("bill-date");
    const billTotal = document.getElementById("bill-total");
    const receiptItems = document.getElementById("receipt-items");

    if (billNo) billNo.innerText = order.billNo;
    if (billDate) billDate.innerText = order.date;
    if (billTotal) billTotal.innerText = order.total.toFixed(2);

    if (receiptItems) {
        receiptItems.innerHTML = "";

        for (let i = 0; i < order.items.length; i++) {
            const item = order.items[i];
            const itemTotal = item.price * item.qty;

            receiptItems.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.qty}</td>
                    <td class="text-right">${itemTotal.toFixed(2)}</td>
                </tr>
            `;
        }
    }
}

function printReceipt() {
    if(!lastOrder) {
        alert("No items to print");
        return;
    }
    fillBill(lastOrder);
    window.print();
}

function submitOrder() {
    if (currentOrder.length === 0) {
        alert("Please select at least one burger first!");
        return;
    }

    let total = 0;
    for (let i = 0; i < currentOrder.length; i++) {
        total = total + (currentOrder[i].price * currentOrder[i].qty);
    }

    totalOrderCount = totalOrderCount + 1;
    totalOrderAmount = totalOrderAmount + total;

    const newBill = {
        billNo: "#" + (1000 + totalOrderCount),
        date: new Date().toLocaleString(),
        items: currentOrder,
        total: total
    };
    lastOrder = newBill;

    fillBill(newBill);
    updateReports();
    
    const modalTotal = document.getElementById("modal-total");
    if (modalTotal) {
        modalTotal.innerText = total.toFixed(2);
    }

    const modal = document.getElementById("thankyou-modal");
    if (modal) {
        modal.style.display = "flex";
    }

    currentOrder = [];
    updateBadge();
    renderOrderTable();
    // printBill()

}

const addMoreBtn = document.getElementById("add-more-items-btn");
if (addMoreBtn) {
    addMoreBtn.addEventListener("click", function () {
        switchTab("menu");
    });

}

function updateReports() {
    const count = document.getElementById("report-order-count");
    const total = document.getElementById("report-order-total");

    if (count) count.innerText = totalOrderCount;
    if (total) total.innerText = totalOrderAmount.toFixed(2);
}


function settings() {
    const shopInput = document.getElementById("shop-name");
    const currencySelect = document.getElementById("currency-select");
    const languageSelect = document.getElementById("language-select");

    if (shopInput) {
        shopInput.addEventListener("input", function () {
            const brandTitle = document.querySelector(".sidebar h2");
            if (brandTitle) {
                brandTitle.innerText = "🍔 " + (shopInput.value || "BurgerBox");
            }
        });
    }

    if (currencySelect) {
        currencySelect.addEventListener("change", function () {
            console.log("Currency changed to:", currencySelect.value);
        });
    }

    if (languageSelect) {
        languageSelect.addEventListener("change", function () {
            console.log("Language changed to:", languageSelect.value);
        });
    }
}

// function submitOrder() {

//     // const tbody = document.getElementById("receipt-items");
//     // tbody.innerHTML = "";
//     // let total = 0;

//     // cart.forEach(item => {
//     //     let///////////////////////////////////////////////
//     // })
// }

settings();
updateReports();

function ReportForm() {
    const modal = document.getElementById("thankyou-modal");
    if (modal) modal.style.display = "none";
    switchTab("reports")
}

function CloseThankYouModal() {
    const modal = document.getElementById("thankyou-modal");
    if (modal) modal.style.display = "none";
    switchTab("menu")
}

// function printBill() {
//     let total
//     document.getElementById("printBill").innerHTML = `
//        `
//     // console.log("hi");

// }