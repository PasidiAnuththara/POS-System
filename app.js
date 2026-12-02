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

let currentOrder = [];

function switchTab(tab){
    const Menuview = document.getElementById("nav-menu");
    const Orderview = document.getElementById("nav-orders");
    // const Reportview = document.getElementById("nav-reports");
    // const Settingsview = document.getElementById("nav-settings");

    if(!Menuview || !Orderview) return;

    if(tab === "menu") {
        Menuview.style.display = "block";
        Orderview.style.display = "none";

        if (navMenu) navMenu.classList.add("active-nav");
        if (navOrders) navOrders.classList.remove("active-nav");
    }else if(tab ==="orders") {
        Menuview.style.display = "none";
        Orderview.style.display = "block";

        if (navMenu) navMenu.classList.remove("active-nav");
        if (navOrders) navOrders.classList.add("active-nav");

        renderOrderTable();
    }
}

function addBurgerToOrder(name,price) {
    const found = currentOrder.find(item => item.name === name && item.price === price);

    if(found) {
        found.qty += 1;
    }else {
        currentOrder.push({name,price,qty:1});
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

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.price.toFixed(2)}</td>
            <td>
                <!-- Quantity අඩු (-1) සහ වැඩි (+1) කරන buttons -->
                <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </td>
            <td>${subtotal.toFixed(2)}</td>
            <td><button class="remove-btn" onclick="deleteOrderItem(${index})">Remove</button></td>
        `;
        tbody.appendChild(tr);
    });
    totalEl.innerText = newTotal.toFixed(2);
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
    alert(`Order placed successfully! Total: Rs. ${total.toFixed(2)}`);

    currentOrder = [];
    updateBadge();
    renderOrderTable();
    switchTab("menu");
}