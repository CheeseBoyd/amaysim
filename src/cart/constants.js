/**
 * In a product mgt software or product db. Products are sometimes separated into variants with price differences 
 * for promos
 * 
 * this aims to emulate those practices
 */
const products = [
    {
        productCode: "ult_small",
        productName: "Unlimited 1GB",
        price: 24.90
    },
    {   
        productCode: "ult_medium",
        productName: "Unlimited 2GB",
        price: 29.90
    },
    {
        productCode: "ult_large",
        productName: "Unlimited 5GB",
        price: 44.90
    },
    {
        productCode: "1gb",
        productName: "1 GB Data-pack",
        price: 9.90
    }
];

const variants = [
    {
        productCode: "ult_small_variant_firstMonthFree",
        productName: "Unlimited 1GB",
        price: 0
    }, 
    {
        productCode: "ult_large_variant_firstMonthDiscount",
        productName: "Unlimited 5GB",
        price: 39.90
    },
    {
        productCode: "1gb_variant_free",
        productName: "1 GB Data-pack",
        price: 0
    }
    
];

/**
 * Variant prefixes are a way of visually linking a product with a variant
 * In a CRM like salesforce, product and product variants are often associated using keys or ids
 */

const variantPrefixes = {
    FREE: "_variant_free",
    FIRST_MONTH_FREE: "_variant_firstMonthFree",
    FIRST_MONTH_DISCOUNTED: "_variant_firstMonthDiscount"
};

const productsAndVariants = [
    ...products,
    ...variants
];

const promoCode = {
   PROMOCODE: 'I<3AMAYSIM',
   discountPercentage: 10
}

module.exports = {
    productsAndVariants,
    variantPrefixes,
    promoCode
}