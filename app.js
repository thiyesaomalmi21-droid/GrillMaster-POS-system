const dialog = document.getElementById("addon-dialog");

let selectedBurger = "";
let basePrice = 0;
const cart = [];

function appearthepopup(name, price) {
  selectedBurger = name;
  basePrice = Number(price);

  // Uncheck any previously checked add-ons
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
  console.log("Added item:", item);
  console.log("Cart:", cart);

  dialog.close();
}  