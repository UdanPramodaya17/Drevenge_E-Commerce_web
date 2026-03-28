

// export function loadCart() {
//   const cart = localStorage.getItem("cart");
//   if (cart != null) {
//     return JSON.parse(cart);
//   } else {
//     return [];
//   }
// }

// export function saveCart(cart) {
//   localStorage.setItem("cart", JSON.stringify(cart));
// }

// export function addCart(productId, quantity) {
//   const cart = loadCart();

//   const index = cart.findIndex((item) => item.productId === productId);

//   if (index === -1) {
//     // Add new item
//     cart.push({ productId, quantity });
//   } else {
//     // Update qty
//     const newquantity = cart[index].quantity + quantity;

//     if (newquantity <= 0) {
//       cart.splice(index, 1); // remove item
//     } else {
//       cart[index].quantity = newquantity; // update item
//     }
//   }

//   saveCart(cart);
// }

// export function DeleteItem(productId) {

//   const cart = loadCart();

//   const index = cart.findIndex((item) => item.productId === productId);

//   if (index!=-1) {
//     cart.splice(index,1)
//     saveCart(cart);
//   }

// }


export function loadCart() {
  const cart = localStorage.getItem("cart");
  if (cart != null) {
    return JSON.parse(cart);
  } else {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addCart(productId, quantity) {
  const cart = loadCart();
  const index = cart.findIndex((item) => item.productId === productId);

  if (index === -1) {
    cart.push({ productId, quantity });
  } else {
    const newquantity = cart[index].quantity + quantity;
    if (newquantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = newquantity;
    }
  }
  saveCart(cart);
}

export function DeleteItem(productId) {
  const cart = loadCart();
  const index = cart.findIndex((item) => item.productId === productId);
  if (index !== -1) {
    cart.splice(index, 1);
    saveCart(cart);
  }
}

// ✅ NEW FUNCTION: Remove multiple specific items (Used after checkout)
export function removeOrderedItems(orderedItemIds) {
  let cart = loadCart();
  // Keep only items that are NOT in the ordered list
  cart = cart.filter((item) => !orderedItemIds.includes(item.productId));
  saveCart(cart);
}