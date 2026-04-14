function calculateDiscount() {
  let amountInput = document.getElementById("amount");
  let amount = Number(amountInput.value);
  let hasCoupon = document.getElementById("coupon").checked;

 
  if (amountInput.value === "") {
    document.getElementById("result").innerText = "Ingresa un monto";
    return;
  }

  let discount = 0;

  if (amount > 100) {
    discount = 0.20;
  } else if (amount > 50) {
    discount = 0.10;
  }

  if (hasCoupon) {
    discount += 0.05;
  }

  let finalPrice = amount - (amount * discount);

  document.getElementById("result").innerText =
    " Total a pagar: $" + finalPrice.toFixed(2);
}