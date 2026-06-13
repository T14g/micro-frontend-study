import faker from 'faker';

export const generateProducts = (count) => {
    let products = '';
    for (let i = 0; i < count; i++) {
        const name = faker.commerce.productName();
        products += `<div>${name}</div>`;
    }
    return products;
};

document.querySelector('#app-products').innerHTML = generateProducts(10);