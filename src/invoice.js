function calculateTax(subtotalCents, taxRate) {
    return Math.floor(subtotalCents * taxRate);
}

function calculateTotal(subtotalCents, taxRate) {
    const tax = calculateTax(subtotalCents, taxRate);

    return subtotalCents + tax;
}

module.exports = {
    calculateTax,
    calculateTotal
};