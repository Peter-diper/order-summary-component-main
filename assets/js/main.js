// cancel order
const cancelBtn = document.querySelector(".cancel--order");
cancelBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to cancel your order?") == true) {
    alert("Order cancelled");
  }
});

//payment
const order = document.querySelector(".order");
order.addEventListener("click", () => {
  alert("processing payment methods...");
});

//change plan
const change = document.querySelector(".change");
const changePlans = document.querySelector(".change-plans");

change.addEventListener("click", () => {
  changePlans.classList.toggle("active");
});

// set plans
//. clone
const getPrice = document.querySelector(".price-get");
const setPrice = document.querySelector(".price-set");

const getDuration = document.querySelector(".get--duration");
const setDuration = document.querySelector(".set--duration");
const set = document.querySelector(".set");

set.addEventListener("click", () => {
  changePlans.classList.replace("active", "deactive");
  const setPrice2 = setPrice.textContent;
  setPrice.textContent = getPrice.textContent;
  getPrice.textContent = setPrice2;

  const setDuration2 = setDuration.textContent;
  setDuration.textContent = getDuration.textContent;
  getDuration.textContent = setDuration2;
});
