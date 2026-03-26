// ================== DATA ==================
let products = [
    {id:1, name:"Sữa Vinamilk", price:32000, stock:10},
    {id:2, name:"Bánh mì", price:15000, stock:20},
];

let cart = [];
let history = [];


// ================== CHUYỂN TAB ==================
function showPage(page){
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    document.getElementById(page).classList.add("active");
}


// ================== POPUP ==================
function showPopup(msg){
    document.getElementById("popupText").innerText = msg;
    document.getElementById("popup").classList.remove("hidden");
}

function closePopup(){
    document.getElementById("popup").classList.add("hidden");
}


// ================== HIỂN THỊ SẢN PHẨM ==================
function renderProducts(){
    let grid = document.getElementById("productGrid");
    let table = document.getElementById("productTable");

    if(grid) grid.innerHTML = "";
    table.innerHTML = "";

    if(products.length === 0){
        table.innerHTML = "<tr><td colspan='4'>Chưa có sản phẩm</td></tr>";
        if(grid) grid.innerHTML = "<p>Chưa có sản phẩm</p>";
        return;
    }

    products.forEach(p=>{
        // CARD bán hàng
        if(grid){
            grid.innerHTML += `
                <div class="card" onclick="addToCart(${p.id})">
                    <h4>${p.name}</h4>
                    <p>${p.price.toLocaleString()} đ</p>
                    <p>Tồn: ${p.stock}</p>
                </div>
            `;
        }

        // TABLE quản lý
        table.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.price.toLocaleString()} đ</td>
                <td>${p.stock}</td>
                <td>
                    <button onclick="deleteProduct(${p.id})">🗑️</button>
                </td>
            </tr>
        `;
    });
}
// ================== THÊM VÀO GIỎ ==================
function addToCart(id){
    let p = products.find(x=>x.id==id);

    if(p.stock <= 0){
        showPopup("Sản phẩm đã hết hàng!");
        return;
    }

    let item = cart.find(x=>x.id==id);

    if(item){
        if(item.qty >= p.stock){
            showPopup("Không đủ hàng!");
            return;
        }
        item.qty++;
    } else {
        cart.push({...p, qty:1});
    }

    renderCart();
}


// ================== HIỂN THỊ GIỎ ==================
function renderCart(){
    let table = document.getElementById("cartTable");
    let total = 0;

    table.innerHTML = "";

    if(cart.length === 0){
        table.innerHTML = "<tr><td colspan='5'>Chưa có sản phẩm</td></tr>";
    }

    cart.forEach((c,i)=>{
        let sum = c.qty * c.price;
        total += sum;

        table.innerHTML += `
            <tr>
                <td>${c.name}</td>
                <td>${c.qty}</td>
                <td>${c.price.toLocaleString()}</td>
                <td>${sum.toLocaleString()}</td>
                <td><button onclick="removeItem(${i})">X</button></td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = total.toLocaleString();
}


// ================== XÓA KHỎI GIỎ ==================
function removeItem(index){
    cart.splice(index,1);
    renderCart();
}


// ================== XÓA SẢN PHẨM ==================
function deleteProduct(id){
    products = products.filter(p => p.id != id);
    renderProducts();
    showPopup("Đã xóa sản phẩm!");
}


// ================== THANH TOÁN ==================
function checkout(){
    if(cart.length === 0){
        showPopup("Chưa có sản phẩm để thanh toán!");
        return;
    }

    // Trừ kho
    cart.forEach(c=>{
        let p = products.find(x=>x.id==c.id);
        if(p){
            p.stock -= c.qty;
        }
    });

    // Lưu lịch sử
    history.push({
        time: new Date().toLocaleString(),
        items: [...cart]
    });

    cart = [];

    renderCart();
    renderProducts();
    renderHistory();

    showPopup("Thanh toán thành công!");
}


// ================== LỊCH SỬ ==================
function renderHistory(){
    let div = document.getElementById("historyList");
    div.innerHTML = "";

    if(history.length === 0){
        div.innerHTML = "<p>Chưa có hóa đơn</p>";
        return;
    }

    history.forEach((bill,i)=>{
        let html = `<div class="bill">
                        <h4>Hóa đơn ${i+1} - ${bill.time}</h4>`;

        bill.items.forEach(p=>{
            html += `<p>${p.name} x ${p.qty}</p>`;
        });

        html += "</div>";

        div.innerHTML += html;
    });
}


// ================== THÊM SẢN PHẨM ==================
function addProduct(){
    let name = document.getElementById("productName").value.trim();
    let price = document.getElementById("productPrice").value;
    let stock = document.getElementById("productStock").value;

    // VALIDATE
    if(name === ""){
        showPopup("Vui lòng nhập tên sản phẩm!");
        return;
    }

    if(price === "" || price <= 0){
        showPopup("Giá không hợp lệ!");
        return;
    }

    if(stock === "" || stock <= 0){
        showPopup("Số lượng không hợp lệ!");
        return;
    }

    products.push({
        id: Date.now(),
        name: name, // <-- cho phép "gạo st25"
        price: Number(price),
        stock: Number(stock)
    });

    // reset input
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productStock").value = "";

    renderProducts();
    showPopup("Thêm sản phẩm thành công!");
}
// ================== KHỞI ĐỘNG ==================

renderProducts();
renderCart();
renderHistory();