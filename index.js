function priceElasticity(price1, quantity1, price2, quantity2) {
    const percentageChangeInPrice = (price2 - price1) / price1;
    const percentageChangeInQuantity = (quantity2 - quantity1) / quantity1;
    return percentageChangeInQuantity / percentageChangeInPrice;
}

function crossElasticity(priceA1, priceA2, quantityB1, quantityB2) {
    const percentageChangeInPriceA = (priceA2 - priceA1) / priceA1;
    const percentageChangeInQuantityB = (quantityB2 - quantityB1) / quantityB1;
    return percentageChangeInQuantityB / percentageChangeInPriceA;
}

function incomeElasticity(income1, quantity1, income2, quantity2) {
    const percentageChangeInIncome = (income2 - income1) / income1;
    const percentageChangeInQuantity = (quantity2 - quantity1) / quantity1;
    return percentageChangeInQuantity / percentageChangeInIncome;
}

function priceElasticityOfSupply(price1, quantity1, price2, quantity2) {
    const percentageChangeInPrice = (price2 - price1) / price1;
    const percentageChangeInQuantity = (quantity2 - quantity1) / quantity1;
    return percentageChangeInQuantity / percentageChangeInPrice;
}