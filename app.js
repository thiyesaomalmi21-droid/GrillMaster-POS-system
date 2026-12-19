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

  Swal.fire({
  position: "top-end",
  icon: "success",
  title: selectedBurger+" is added to the cart",
  showConfirmButton: false,
  timer: 1500
});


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



