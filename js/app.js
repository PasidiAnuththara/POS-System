/*let currentOrder = [];
let reportCount = 0;
let reportTotal = 0;
let totalOrderCount = 0;
let totalOrderAmount = 0;

function btnLogin(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log(username);
    console.log(password);

    if(username === "admin" && password === "admin00"){
        window.location.assign("homepage.html");
    }else{
        alert("Invalid Username or Password");
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";
    }
}

function switchTab(tab){
    const Menuview = document.getElementById("menu-view");
    const Orderview = document.getElementById("orders-view");
    const Reportsview = document.getElementById("reports-view");
    const Settingview = document.getElementById("settings-view");

    const MenuForm = document.getElementById("nav-menu");
    const OrdersTable = document.getElementById("nav-orders");
    const NavReports = document.getElementById("nav-reports");
    const NavSettings = document.getElementById("nav-setings");

    if(!Menuview || !Orderview) return;

    Menuview.style.display = "none";
    Orderview.style.display = "none"
    if (Reportsview) Reportsview.style.display = "none";
    if (Settingview) Settingview.style.display = "none";

    if (MenuForm) MenuForm.classList.remove("active-nav");
    if (OrdersTable) OrdersTable.classList.remove("active-nav");
    if (NavReports) NavReports.classList.remove("active-nav");
    if (NavSettings) NavSettings.classList.remove("active-nav");

    if (tab === "menu") {
        Menuview.style.display = "block";
        if (MenuForm) MenuForm.classList.add("active-nav");
    } else if (tab === "orders") {
        Orderview.style.display = "block";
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
    updateReports();
}

function addBurgerToOrder(name,price) {
    const found = currentOrder.find(item => item.name === name && item.price === price);

    if(found) {
        found.qty += 1;
    }else {
        currentOrder.push({name,price,qty:1,note:""});
    }

    updateBadge();
    alert(`${name}added to order!`);
}

function updateBadge(){
    const badge = document.getElementById("order-badge");
    if(!badge) return;

    const totalQty = currentOrder.reduce((sum, item) => sum + item.qty, 0);
    badge.innerText = totalQty;
}

function renderOrderTable(){
    const tbody = document.getElementById("orders-tbody");
    const totalEl = document.getElementById("order-total");
    if (!tbody || !totalEl) return;

    tbody.innerHTML = "";
    let newTotal = 0;

    if (currentOrder.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No burgers added yet. Click a burger in Menu.</td></tr>`;
        totalEl.innerText = "0.00";
        return;
    }

    currentOrder.forEach((item,index) => {
        const subtotal = item.price * item.qty;
        newTotal += subtotal;

        const noteText=item.note
            ? `<div style="font-size: 12px; color: #555; margin-top: 3px;">Note: ${item.note}</div>`
            : "";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div>${item.name}</div>
                ${noteText}
            </td>
            <td>${item.price.toFixed(2)}</td>
            <td>
                <button type="button" class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </td>
            <td>${subtotal.toFixed(2)}</td>
            <td>
                <button type="button" class="remove-btn" onclick="deleteOrderItem(${index})">Remove</button>
                <button type="button" class="note-btn" onclick="editNote(${index})">Note</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    totalEl.innerText = newTotal.toFixed(2);
}

function deleteOrderItem(index) {
    currentOrder.splice(index,1);
    updateBadge();
    renderOrderTable();
}

function editNote(index) {
    const currentNote= currentOrder[index].note || "";
    const updateNote=prompt(`Enter note for ${currentOrder[index].name}:`, currentNote);

    if(updateNote!==null) {
        currentOrder[index].note=updateNote.trim();
        renderOrderTable();
    }
}

function updateQty(index,delta) {
    currentOrder[index].qty += delta;

    if(currentOrder[index].qty <= 0 ) {
        currentOrder.splice(index, 1);
    }

    updateBadge();
    renderOrderTable();
}

function submitOrder() {
    if(currentOrder.length === 0) {
        alert("Please select at least one burger first!");
        return;
    }

    const total = currentOrder.reduce((sum, item) => sum + item.price * item.qty, 0);
    

    document.getElementById("modal-total").innerText = total.toFixed(2);
    totalOrderCount = totalOrderCount + 1;
    totalOrderAmount = totalOrderAmount + Number(total);
    updateReports();

    const info = document.getElementById("modal-order-info");
    if (info) {
        info.innerText = "Order #" + totalOrderCount + " placed! Thank you for choosing us.";
    }
    document.getElementById("thankyou-modal").style.display = "flex";

    currentOrder = [];
    updateBadge();
    renderOrderTable();
}

const addMoreBtn = document.getElementById("add-more-items-btn");

if(addMoreBtn) {
    addMoreBtn.addEventListener("click",()=>{
        switchTab("menu");
    });
}

function closeThankYouModal() {
    document.getElementById("thankyou-modal").style.display = "none";
    switchTab("menu");
}

function updateReports() {
    const count = document.getElementById("report-order-count");
    const total = document.getElementById("report-order-total");

    if(count)count.innerText=totalOrderCount;
    if(total)total.innerText=totalOrderAmount.toFixed(2);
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

    settings();
}

function ReportForm() {
    document.getElementById("thankyou-modal").style.display = "none";
    switchTab("reports");
}

function CloseThankYouModal() {
    document.getElementById("thankyou-modal").style.display = "none";
    switchTab("menu");
}*/



let currentOrder = [];
let totalOrderCount = 0;
let totalOrderAmount = 0;

function btnLogin(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log(username);
    console.log(password);

    if(username === "admin" && password === "admin00"){
        window.location.assign("homepage.html");
    }else{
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
    const NavSettings = document.getElementById("nav-setings");
}

