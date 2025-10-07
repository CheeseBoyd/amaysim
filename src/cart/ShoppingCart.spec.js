const { applyPricingRules } = require("./pricingRules");
const { ShoppingCart } = require("./ShoppingCart");


/**
 * Unit test to cover test scenarios 
 */

describe('ShoppingCart', () => {

    beforeEach(()=>{
        cart = new ShoppingCart();
        cart.new(applyPricingRules);
    })
    afterEach(() => {
        cart.clearCart()
    });

    test('Scenario 1: should apply two-for-one pricing for first month', () => {
        cart.add("ult_small")
        cart.add("ult_small")
        cart.add("ult_small")
        cart.add("ult_large")
        cart.computeCart();
        expect(cart.log().cartItems).toEqual([
            'ult_small',
            'ult_small',
            'ult_large',
            'ult_small_variant_firstMonthFree'
         ])
        expect(cart.log().total).toEqual(94.7)
    });

    test('Scenario 2: Should apply bulk pricing for first month', () => {
        cart.add("ult_small");
        cart.add("ult_small");
        cart.add("ult_large");
        cart.add("ult_large");
        cart.add("ult_large");
        cart.add("ult_large");
        cart.computeCart();
        expect(cart.log().cartItems).toEqual([
            'ult_small',
            'ult_small',
            'ult_large_variant_firstMonthDiscount',
            'ult_large_variant_firstMonthDiscount',
            'ult_large_variant_firstMonthDiscount',
            'ult_large_variant_firstMonthDiscount'
        ])
        expect(cart.log().total).toEqual(209.4)
    });
    
    test('Scenario 3: Should apply bundle item', () => {
        cart.add("ult_small");
        cart.add("ult_medium");
        cart.add("ult_medium");
        cart.computeCart();
        expect(cart.log().cartItems).toEqual([
            'ult_small',
            'ult_medium',
            'ult_medium',
            '1gb_variant_free',
            '1gb_variant_free'
        ])
        expect(cart.log().total).toEqual(84.7)
    });
    
    test('Scenario 4: Should apply promo code pricing item', () => {
        cart.add("ult_small");
        cart.add("1gb", "I<3AMAYSIM");
        cart.computeCart();
        expect(cart.log().cartItems).toEqual([ 'ult_small', '1gb' ])
        expect(cart.log().total).toEqual(31.32)
    });
})