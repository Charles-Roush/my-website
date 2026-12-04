function fahrenheitToCelsius(f) {
    return (f-32)*(5/9)
}
const t1 = fahrenheitToCelsius(212)
const t2 = fahrenheitToCelsius(68)

console.log(`212 in c = ${t1}\n68 in c = ${t2}`)

const milesToKilometers = (m) => (m * 1.609)

const d1 = milesToKilometers(5)
const d2 = milesToKilometers(26.2)
console.log(`5m to km is ${d1}\n26.2 is ${d2}`)

function calculateTotalCost(price, taxRate, shippingFee) {
    return price*(1+taxRate)+shippingFee
}

const totalCost = calculateTotalCost(50, 0.06, 8)
console.log(`total cost = $${totalCost}`)