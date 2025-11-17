document.addEventListener("DOMContentLoaded", () => {
  const countSpan = document.getElementById("cart-count");
  if (countSpan) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    countSpan.textContent = cart.length;
  }
});
