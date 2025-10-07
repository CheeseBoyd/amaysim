const { variantPrefixes, promoCode} = require("./constants");

/**
 * Adds one free item code if the number of itemCode found is greater or equal to two
 * @param {cartItems} cartItems | string array
 * @param {itemCode} itemCode string
 * @returns {cartItems}
 */
const applyThreeForTwo = (cartItems, itemCode = 'ult_small') => {
  const promoItems = cartItems.filter(i => {
    if (i === itemCode) {
      return true;
    }
  });

  // 3x promo items should only pay for two for the first month
  // If the user purchases 6x items. Should they be entitled to pay for 4 items for the first month?

  // in a true shopping cart this question should be raised to business
  if (
    promoItems.length >= 3 &&
    !cartItems.includes(itemCode + variantPrefixes.FIRST_MONTH_FREE)
  ) {
    const firstItemIndex = cartItems.findIndex(i => i === itemCode);
    cartItems.splice(firstItemIndex, 1);
    cartItems.push(itemCode + variantPrefixes.FIRST_MONTH_FREE);
  }
  // return existing cart if promo condition is not met
  return cartItems;
};

/**
 * Swaps targeted itemcode with discounted item code if bulk condition is met
 * @param {cartItems} cartItems | string array
 * @param {itemCode} itemCode string
 * @returns {cartItems}
 */
const applyBulkDiscount = (cartItems, itemCode = "ult_large") => {
    const bulkItems = cartItems.filter(i => {
        if(i === itemCode) {
            return true
        }
    })

    // bulk conditon
    if(bulkItems.length > 3) {
        return cartItems.map( i => {
            if(i === itemCode) {
                return itemCode + variantPrefixes.FIRST_MONTH_DISCOUNTED
            }
            return i
        })
    }
    // return existing cart if promo condition is not met
    return cartItems;
};

/**
 * Adds bundle item to cart for each promo item in cart
 * @param {cartItems} cartItems | string array
 * @param {itemCode} itemCode | string 
 * @param {bundleItemCode} bundleItemCode | string
 * @returns {cartItems}
 */
const applyBundle = (cartItems, itemCode = "ult_medium", bundleItemCode = "1gb") => {
    const promoItems = cartItems.filter(i => {
        if(i === itemCode) {
            return true
        }
    })

    // adds bundle item for each promo item found
    if(promoItems.length) {
        promoItems.forEach( i => {
            cartItems.push(bundleItemCode + variantPrefixes.FREE)
        })
    };
    // return existing cart if promo condition is not met
    return cartItems;
};

/**
 * simple promo code validation 
 * @param {discountCode} discountCode | string
 * @returns {boolean}
 */
const validateDiscountCode = (discountCode) => {
    // Ideally, you would want to keep track of promo codes that have been used or expired
    // For simplicity and demonstration we will do it like this
    return discountCode === promoCode.PROMOCODE
}


// swappable pricing rules as the business requirements changes
const applyPricingRules = (cartItems) => {
    let tempCart = cartItems;
    tempCart = applyThreeForTwo(tempCart);
    tempCart = applyBulkDiscount(tempCart);
    tempCart = applyBundle(tempCart);

    return tempCart;
}

module.exports = {
    applyPricingRules,
    validateDiscountCode
}