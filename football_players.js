// ============================================
// PROGRAM 2: Sports Store Shopping Cart
// Using Functions and Prototypes
// ============================================

const dividerThick = "=".repeat(62);
const dividerThin  = "-".repeat(62);


// -- Product Constructor ---------------------
function Product(id, name, price, category) {
  this.id       = id;
  this.name     = name;
  this.price    = price;
  this.category = category;
}

Product.prototype.getDetails = function () {
  return `[${this.category}] ${this.name} - $${this.price.toFixed(2)}`;
};

Product.prototype.applyDiscount = function (percent) {
  return parseFloat((this.price * (1 - percent / 100)).toFixed(2));
};


// -- CartItem Constructor --------------------
function CartItem(product, quantity) {
  this.product  = product;
  this.quantity = quantity;
}

CartItem.prototype.getSubtotal = function () {
  return parseFloat((this.product.price * this.quantity).toFixed(2));
};

CartItem.prototype.toString = function () {
  const name     = this.product.name.padEnd(24);
  const price    = this.product.price.toFixed(2).padStart(7);
  const subtotal = this.getSubtotal().toFixed(2).padStart(8);
  return `  - ${name} x${this.quantity}  @$${price}  = $${subtotal}`;
};


// -- ShoppingCart Constructor ----------------
function ShoppingCart(owner) {
  this.owner    = owner;
  this.items    = [];
  this.discount = 0;
}

ShoppingCart.prototype.addItem = function (product, quantity) {
  quantity = quantity || 1;
  const existing = this.items.find(item => item.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
    console.log(`  "${product.name}" already in cart - quantity updated to ${existing.quantity}`);
  } else {
    this.items.push(new CartItem(product, quantity));
    console.log(`  Added "${product.name}" (x${quantity})`);
  }
};

ShoppingCart.prototype.removeItem = function (productId) {
  const index = this.items.findIndex(item => item.product.id === productId);
  if (index !== -1) {
    console.log(`  Removed "${this.items[index].product.name}" from cart`);
    this.items.splice(index, 1);
  } else {
    console.log("  Item not found in cart");
  }
};

ShoppingCart.prototype.updateQuantity = function (productId, quantity) {
  const item = this.items.find(i => i.product.id === productId);
  if (!item) { console.log("  Item not found."); return; }
  if (quantity <= 0) {
    this.removeItem(productId);
  } else {
    item.quantity = quantity;
    console.log(`  "${item.product.name}" quantity updated to ${quantity}`);
  }
};

ShoppingCart.prototype.applyCoupon = function (code) {
  const coupons = { GOAL10: 10, DERBY20: 20, CHAMPION50: 50 };
  if (coupons[code]) {
    this.discount = coupons[code];
    console.log(`  Coupon "${code}" applied - ${this.discount}% discount`);
  } else {
    console.log(`  Invalid coupon code: "${code}"`);
  }
};

ShoppingCart.prototype.filterByCategory = function (category) {
  return this.items.filter(
    item => item.product.category.toLowerCase() === category.toLowerCase()
  );
};

ShoppingCart.prototype.getSubtotal = function () {
  return parseFloat(
    this.items.reduce((sum, item) => sum + item.getSubtotal(), 0).toFixed(2)
  );
};

ShoppingCart.prototype.getTotal = function () {
  const afterDiscount = this.getSubtotal() * (1 - this.discount / 100);
  return parseFloat((afterDiscount * 1.08).toFixed(2));
};

ShoppingCart.prototype.printReceipt = function () {
  console.log(`\n${dividerThick}`);
  console.log(`  SPORTS STORE - ${this.owner}'s Cart`);
  console.log(dividerThick);

  if (this.items.length === 0) {
    console.log("  Your cart is empty.");
    console.log(dividerThick);
    return;
  }

  const categories = [...new Set(this.items.map(i => i.product.category))];
  categories.forEach(cat => {
    console.log(`\n  ${cat}`);
    this.filterByCategory(cat).forEach(item => console.log(item.toString()));
  });

  const sub      = this.getSubtotal();
  const dis      = this.discount;
  const saved    = parseFloat((sub * dis / 100).toFixed(2));
  const taxBase  = sub * (1 - dis / 100);
  const tax      = parseFloat((taxBase * 0.08).toFixed(2));
  const total    = this.getTotal();

  const col1Width = 44;

  console.log(`\n${dividerThin}`);
  console.log(`  ${"Subtotal".padEnd(col1Width)}$${sub.toFixed(2).padStart(10)}`);
  if (dis > 0) {
    const discountLabel = `Discount (${dis}%)`;
    console.log(`  ${discountLabel.padEnd(col1Width)}-$${saved.toFixed(2).padStart(9)}`);
  }
  console.log(`  ${"Tax (8%)".padEnd(col1Width)}$${tax.toFixed(2).padStart(10)}`);
  console.log(dividerThin);
  console.log(`  ${"TOTAL".padEnd(col1Width)}$${total.toFixed(2).padStart(10)}`);
  console.log(dividerThick);
  console.log(`  Items: ${this.items.length} | Thank you for shopping, ${this.owner}!`);
  console.log(`${dividerThick}\n`);
};


// -- Demo ------------------------------------
console.log("Welcome to the Sports Store\n");

const jersey    = new Product(1, "Haaland #9 Jersey",    89.99,  "Jerseys");
const boots     = new Product(2, "Nike Mercurial Boots", 129.99, "Footwear");
const ball      = new Product(3, "FIFA Match Ball",       49.99,  "Equipment");
const gloves    = new Product(4, "Goalkeeper Gloves",     34.99,  "Equipment");
const shorts    = new Product(5, "Training Shorts",       24.99,  "Apparel");
const mbappeKit = new Product(6, "Mbappe #7 Full Kit",  109.99,  "Jerseys");

console.log("Available Products:");
[jersey, boots, ball, gloves, shorts, mbappeKit].forEach(p =>
  console.log(`  ${p.getDetails()}`)
);

const cart = new ShoppingCart("Chidi");

console.log("\nAdding items to cart...");
cart.addItem(jersey, 1);
cart.addItem(boots, 1);
cart.addItem(ball, 2);
cart.addItem(gloves, 1);
cart.addItem(shorts, 3);
cart.addItem(jersey, 1);

console.log("\nUpdating quantity...");
cart.updateQuantity(3, 1);

console.log("\nRemoving an item...");
cart.removeItem(4);

console.log("\nApplying a coupon...");
cart.applyCoupon("GOAL10");
cart.applyCoupon("OFFSIDE");

cart.printReceipt();