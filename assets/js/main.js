const cancelBtn = document.querySelector(".cancel--order");
cancelBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to cancel your order?") == true) {
    alert("Order cancelled");
  }
});

const order = document.querySelector(".order");
order.addEventListener("click", () => {
  alert("processing payment methods...");
});
