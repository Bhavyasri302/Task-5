document.getElementById("checkoutForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const contact = document.getElementById("contact").value.trim();

  if (name === "" || contact.length < 9) {
    alert("Please enter valid details!");
  } else {
    alert(`Thank you, ${name}! Your order has been placed successfully.`);
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  }
});
