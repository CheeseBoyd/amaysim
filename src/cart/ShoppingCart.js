const { productsAndVariants, promoCode } = require("./constants");
const { validateDiscountCode } = require("./pricingRules");


class ShoppingCart {
    pricingRule = () => {};
    cartItems = [];
    mapppedCartItems = [];
    total = 0;
    promoCode = "";
    cartDisplayContents = [];

    // initializes modular pricing rules to be used by computeCart
    new = (pricingRules = (cartItems, promoCode) => {return cartItems}) => {
        this.pricingRule = pricingRules;
    };
    /**
     * takes an item code and pushes it to the cart item list, takes an optional promocode
     * @param {item} item string 
     * @param {promoCode} promoCode string
     */
    // adds item to cart list, sets promo code if present
    add = (item, promoCode = "") => {
        this.cartItems.push(item);
        if(validateDiscountCode(promoCode)) {
            this.promoCode = promoCode
        }
    };

    
    // applies pricing rules modifier to cart data
    computeCart = () => {
        this.cartItems = this.pricingRule(this.cartItems, this.promoCode);
    }
    computeTotal = () => {
        let temp = 0;
        this.mapppedCartItems.forEach(element => {
            temp += element.price;
        });
        // apply discount code if present 
        if(this.promoCode.length > 1) {
            temp -= temp * (promoCode.discountPercentage / 100) 
        }
        // round up to two decimal places
        this.total = Math.ceil(temp * 100) / 100
    };
    // reset
    clearCart = () => {
        this.cartItems = [];
        this.total = 0;
        this.promoCode = ""
    };
    // for debugging, unit testing
    log = () => {
        this.mapProductCodeToItem()
        this.computeTotal()
        // console.log(this.cartItems.sort());
        console.table(this.cartDisplayContents);
        console.log(`promocode used:`,this.promoCode || 'none');
        console.log(`first month total:`, this.total);

        return {
            cartItems: this.cartItems,
            detailedCartItems: this.mapppedCartItems,
            total: this.total,
        }
    };
    // gets pricing, product info
    mapProductCodeToItem = () => {
        const mapped = this.cartItems.map(pCode => {
            return productsAndVariants.filter(j => j.productCode === pCode)[0]
        });
        this.cartDisplayContents = mapped.map( i => {
            return { "product name": i.productName, "price": i.price}
        })
        this.mapppedCartItems = mapped
    };

}
exports.ShoppingCart = ShoppingCart;
