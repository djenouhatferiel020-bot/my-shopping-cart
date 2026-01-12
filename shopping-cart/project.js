// 1. Sélectionner tous les boutons + et -
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");

// 2. Sélectionner tous les boutons supprimer
const deleteBtns = document.querySelectorAll(".delete");

// 3. Sélectionner tous les boutons cœur
const likeBtns = document.querySelectorAll(".like");

// 4. Sélectionner le total
const totalPriceEl = document.querySelector("#total-price");

// Fonction pour mettre à jour le prix total
function updateTotal() {
  let total = 0;
  const items = document.querySelectorAll(".item");
  items.forEach((item) => {
    const price = parseFloat(item.querySelector(".price").textContent);
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  totalPriceEl.textContent = total.toFixed(2);
}

// 5. Gérer les boutons +
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });
});

// 6. Gérer les boutons -
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.parentElement.querySelector(".quantity");
    if (parseInt(quantityEl.textContent) > 1) {
      quantityEl.textContent = parseInt(quantityEl.textContent) - 1;
      updateTotal();
    }
  });
});

// 7. Gérer les boutons supprimer
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".item").remove();
    updateTotal();
  });
});

// 8. Gérer les boutons cœur
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked"); // CSS change le cœur en rouge
  });
});

// Initialiser le total au chargement
updateTotal();
