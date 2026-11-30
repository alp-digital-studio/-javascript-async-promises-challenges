
const orders = [
    { id: 1, product: "Laptop", stock: 5 },
    { id: 2, product: "Mouse", stock: 0 },
    { id: 3, product: "Keyboard", stock: 8 }
];

// Order Processing Function
function processOrder(orderId) {
    // TODO: Promise yaradın.
    // TODO: 2 saniyəlik gecikmə əlavə edin.
    // TODO: Sifarişi ID-yə görə tapın.
    // TODO: Məhsulun stock dəyərini yoxlayın.
    // TODO: resolve() və reject() istifadə edin.

    const orders = [
    { id: 1, product: "Laptop", stock: 5 },
    { id: 2, product: "Mouse", stock: 0 },
    { id: 3, product: "Keyboard", stock: 8 }
];

// Order Processing Function
function processOrder(orderId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let order = orders.find(function(item) {
                return item.id === orderId;
            });

            if (!order) {
                reject("Order not found!");
            } else if (order.stock <= 0) {
                reject("Out of stock!");
            } else {
                resolve("Order successful: " + order.product);
            }
        }, 2000);
    });
}

// Run
processOrder(1)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Order process completed!");
    });
}

// Run
processOrder(1)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Order process completed!");
    });

// Digər testlər:
// processOrder(2)
// processOrder(99)
