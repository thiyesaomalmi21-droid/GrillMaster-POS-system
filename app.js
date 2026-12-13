const dialog = document.getElementById("addon-dialog");

let selectedBurger = "";
let basePrice = 0;
const cart = [];

function appearthepopup(name, price) {
  selectedBurger = name;
  basePrice = Number(price);

  dialog.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.checked = false;
  });

  dialog.showModal();
}

function closeDialog() {
  dialog.close();
}

function addBurgerToCart() {
  const checkedBoxes = [...dialog.querySelectorAll('input[type="checkbox"]:checked')];

  const addons = checkedBoxes.map((cb) => cb.dataset.addon);
  const addonsTotal = checkedBoxes.reduce((sum, cb) => sum + Number(cb.value), 0);
  const finalPrice = basePrice + addonsTotal;

  const item = {
    name: selectedBurger,
    basePrice: basePrice,
    addons: addons,
    addonsTotal: addonsTotal,
    finalPrice: finalPrice,
  };

  
  cart.push(item);

  localStorage.setItem("myOrder",JSON.stringify(cart))


  openCart();
  dialog.close();
}

function openCart() {

  const obj=JSON.parse(localStorage.getItem("myOrder"))
  console.log(obj);
  

  const cartContainer = document.getElementById("cart");
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="text-muted mb-0">Your cart is empty.</p>`;
    return;
  }

  let cardsHTML = `<div class="d-flex flex-wrap gap-3">`;
  let grandTotal = 0;

  for (const item of cart) {
    grandTotal += item.finalPrice;
    const addonText = item.addons.length > 0 ? item.addons.join(", ") : "None";

    cardsHTML += `
      <div class="card" style="width: 18rem;">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <p class="mb-1">Base Price: <strong>Rs ${item.basePrice}/-</strong></p>
          <p class="mb-1">Add-ons (${addonText}): <strong>+Rs ${item.addonsTotal}/-</strong></p>
          <hr>
          <p class="fw-bold mb-0">Item Total: Rs ${item.finalPrice}/-</p>
        </div>
      </div>
    `;
  }

  cardsHTML += `</div>`;
  cardsHTML += `<h4 class="mt-4">Grand Total: Rs ${grandTotal}/-</h4>`;

  cartContainer.innerHTML = cardsHTML;
}

let currentTotalBill = 0;

function buildBillHTML() {
  if (cart.length === 0) {
    currentTotalBill = 0;
    return `<p class="text-muted mb-0">No items in the cart to generate a bill.</p>`;
  }

  let rowsHTML = "";
  let totalAmount = 0;

  for (const item of cart) {
    totalAmount += item.finalPrice;
    const addonDetails =
      item.addons.length > 0
        ? `${item.addons.join(", ")} (+Rs ${item.addonsTotal}/-)`
        : "No add-ons";

    rowsHTML += `
      <tr>
        <td>
          <strong>${item.name}</strong><br>
          <small class="text-muted">Base: Rs ${item.basePrice}/- | Add-ons: ${addonDetails}</small>
        </td>
        <td class="text-end align-middle"><strong>Rs ${item.finalPrice}/-</strong></td>
      </tr>
    `;
  }

  currentTotalBill = totalAmount;
  const now = new Date().toLocaleString();

  return `
    <div class="text-center mb-3">
      <h4 class="mb-0">🍔 Grill & Go</h4>
      <small class="text-muted">GrillMaster POS Bill • ${now}</small>
    </div>
    <hr>
    <table class="table table-borderless mb-2">
      <tbody>
        ${rowsHTML}
      </tbody>
    </table>
    <hr>
    <div class="d-flex justify-content-between fs-5 fw-bold mb-3">
      <span>Total Bill</span>
      <span>Rs ${totalAmount}/-</span>
    </div>

    <div class="input-group mb-3">
      <span class="input-group-text">Cash Paid (Rs)</span>
      <input type="number" id="cash-paid" class="form-control" placeholder="Enter amount" min="0">
      <button type="button" class="btn btn-success" onclick="payBill()">Pay</button>
    </div>

    <div id="payment-result"></div>
  `;
}
function generateBill() {
  const billCard = document.getElementById("bill-card");
  const billOutput = document.getElementById("bill-output");

  if (!billCard || !billOutput) {
    console.error("Missing #bill-card or #bill-output in HTML");
    return;
  }

  billOutput.innerHTML = buildBillHTML();
  billCard.style.display = "block";
}

function payBill() {
  const cashInput = document.getElementById("cash-paid");
  const resultDiv = document.getElementById("payment-result");
  const paidAmount = Number(cashInput.value);

  if (!cashInput.value || paidAmount < 0) {
    resultDiv.innerHTML = `<div class="alert alert-warning mb-0">Please enter a valid payment amount.</div>`;
    return;
  }

  if (paidAmount < currentTotalBill) {
    const balanceDue = currentTotalBill - paidAmount;
    resultDiv.innerHTML = `
      <div class="alert alert-danger mb-0">
        Insufficient amount! Remaining balance to pay: <strong>Rs ${balanceDue}/-</strong>
      </div>
    `;
  } else {
    const remainingChange = paidAmount - currentTotalBill;
    resultDiv.innerHTML = `
      <div class="alert alert-success mb-0">
        Payment successful! Remaining balance (Change): <strong>Rs ${remainingChange}/-</strong>
      </div> `;
  }
}