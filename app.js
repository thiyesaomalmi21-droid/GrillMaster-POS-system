//console.log("Heloo");
const ADD_ONS = [
  { id: "extra-cheese", label: "Extra Cheese Slice", price: 150 },
  { id: "extra-patty", label: "Extra Patty", price: 450 },
  { id: "fries", label: "Crispy Fries", price: 350 },
  { id: "spicy-sauce", label: "Spicy House Sauce", price: 100 }
];

function appearthepopup(name,price){
    Swal.fire({
        title: "Cart",
        text: ("name :"+name),
        text:'add Ons ',
        footer: "<a href=\"#\">Why do I have this issue?</a>"
    });
}