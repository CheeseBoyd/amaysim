const { applyPricingRules } = require("./src/cart/pricingRules");
const app = require("./src/index");
const cart = new app.app.ShoppingCart();

/**
 * Simulation of add-to-cart user interaction
 * Does not cover removing items in cart
 * 
 * 1. Simulates user adding to cart
 * 2. Simulates calculation of prices and display of items
 * 3. Cart reset for next scenario
 */

cart.new(applyPricingRules);
console.log("scenario 1 -------------------------------------")
cart.add("ult_small")
cart.add("ult_small")
cart.add("ult_small")
cart.add("ult_large")

cart.computeCart();
cart.log();
cart.clearCart();

console.log("scenario 2 -------------------------------------")
cart.add("ult_small");
cart.add("ult_small");
cart.add("ult_large");
cart.add("ult_large");
cart.add("ult_large");
cart.add("ult_large");

cart.computeCart();
cart.log();
cart.clearCart();

console.log("scenario 3 -------------------------------------")
cart.add("ult_small");
cart.add("ult_medium");
cart.add("ult_medium");

cart.computeCart();
cart.log();
cart.clearCart();

console.log("scenario 4 -------------------------------------")
cart.add("ult_small");
cart.add("1gb", "I<3AMAYSIM");

cart.computeCart();
cart.log();
cart.clearCart();

