let cart = []
let cartItem = []

const DisplayMovies = (movies = cart) => {
  let show = ``
  movies.forEach(item => {
    show += `<div class="col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="card pb-4 shadow-sm h-100">
          <img style="height: 350px;" class="object-fit-cover"
            src="${item.image}" alt="${item.name}">
          <div class="w-100 px-3 py-2">
            <h5 class="card-title">${item.name}</h5>
            <div class="movie-rating mb-2">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-half"></i>
              <span class="text-denger ms-1">${item.rate}/10</span>
            </div>
           
            <p class="card-text flex-grow-1">${item.description.substring(0, 80)}...</p>
            <p class="text-danger fw-semibold fs-5">$${item.price}</p>
          </div>
          <div class="w-100 px-3">
            <button type="button" onclick="AddtoCart(${item.id})" class="btn btn-danger mt-auto w-100">
              <i class="bi bi-cart-plus me-2"></i>Add to Cart
            </button>
          </div>
        </div>
      </div>`
  })
  document.getElementById("show-products").innerHTML = show
  Updatecart()
}

  fetch("https://raw.githubusercontent.com/Sambathousa/movie/main/movie.json")
  .then(res => res.json())
  .then(data => {
    cart = data;
    DisplayMovies(); 
  })
  .catch(err => console.log(err));
  
document.getElementById("search-input").addEventListener("input", (e) => {
  const valuesearch = e.target.value.toLowerCase();
  const finds = cart.filter(pro => {
    return pro.name.toLowerCase().includes(valuesearch)
  })
  if (finds.length > 0) {
    DisplayMovies(finds)
  } else {
    document.getElementById("show-products").innerHTML = `<div class="w-100">
        <h2 class="text-center text-danger">No Movies Found!</h2>
      </div>`
  }
})

const AddtoCart = (productId) => {
  const products = cart.find(p => p.id === productId)
  const itemcart = cartItem.find(i => i.id === productId)
  if (itemcart) {
    itemcart.qty += 1;
  } else {
    cartItem.push({ ...products, qty: 1 })
  }
  Swal.fire({
    position: "top-end",
    icon: "success",
    name: `${products.name} Added to Cart`,
    showConfirmButton: false,
    timer: 1500
  });
  Updatecart()
}

const Updatecart = () => {
  const tocart = document.getElementById("tocart")
  const cart_count = document.getElementById("cart-count")

  const totalItem = cartItem.reduce((sum, i) => sum + i.qty, 0)
  cart_count.innerHTML = totalItem
  let show = ``
  let showitem = ``
  if (cartItem.length === 0) {
    tocart.innerHTML = `<div class="text-center py-5">
      <i class="bi bi-cart-x fs-1 text-muted"></i>
      <h4 class="mt-3 text-muted">Your Cart Is Empty</h4>
    </div>`
    show += `
      <div class="d-flex justify-content-between fs-5 fw-bold mt-2">
        <span>Total</span>
        <span>$0.00</span>
      </div>
      <button onclick="Checkout()" class="btn btn-danger w-100 mt-3"><i class="bi bi-credit-card me-2"></i>Proceed to Checkout</button>`
    document.getElementById("cart-sumary").innerHTML = show
  } else {
    cartItem.forEach(item => {
      showitem += `<div class="d-flex align-items-center border-bottom pb-3 mb-3">
        <img src="${item.image }"
          class="rounded" style="width: 70px; height: 100px; object-fit: cover;" alt="">
        <div class="ms-3 flex-grow-1">
          <h6 class="mb-1">${item.name}</h6>
          <p class="text-danger fw-semibold mb-1">$${item.price}</p>
          <div class="d-flex align-items-center gap-2">
            <button onclick="UpdateQty(${item.id}, -1)" class="btn btn-sm btn-outline-secondary">-</button>
            <span class="fw-semibold">${item.qty}</span>
            <button onclick="UpdateQty(${item.id}, 1)" class="btn btn-sm btn-outline-secondary">+</button>
          </div>
        </div>
        <button onclick="RemoveCart(${item.id})" class="btn btn-sm btn-outline-danger ms-2"><i class="bi bi-trash"></i></button>
      </div>`
    })
    tocart.innerHTML = showitem

    let subtotal = cartItem.reduce((sum, pro) => sum + pro.qty * parseFloat(pro.price), 0)
    let total = subtotal 

    show += `<div class="d-flex justify-content-between">
        
      </div>
      
      <div class="d-flex justify-content-between fs-5 fw-bold mt-2">
        <span>Total</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <button onclick="Checkout()" class="btn btn-danger w-100 mt-3"><i class="bi bi-credit-card me-2"></i>Proceed to Checkout</button>`

    document.getElementById("cart-sumary").innerHTML = show
  }
}

const RemoveCart = (productId) => {
  cartItem = cartItem.filter(i => i.id !== productId);
  Updatecart();
}

const UpdateQty = (productId, change) => {
  const item = cartItem.find(i => i.id === productId);
  if (item) {
    item.qty += change;
    if (item.qty < 1) {
      RemoveCart(productId);
    } else {
      Updatecart();
    }
  }
}

const Checkout = () => {
  if (cartItem.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Your Cart Is Empty",
      text: "Please add movies to your cart!",
    });
  } else {
    const total = cartItem.reduce((sum, pro) => sum + pro.qty * parseFloat(pro.price), 0) + 2.99;
    cartItem = []
    Updatecart()
    Swal.fire({
      title: "Thank You For Your Order!",
      text: `Total: $${total.toFixed(2)}`,
      icon: "success"
    });
  }
}