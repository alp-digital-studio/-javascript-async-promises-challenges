const orders = [
    {
        id: 101,
        product: "Laptop",
        price: 1200,
        available: true
    },
    {
        id: 102,
        product: "Mouse",
        price: 25,
        available: false
    },
    {
        id: 103,
        product: "Monitor",
        price: 300,
        available: true
    }
];

let userBalance = 1500;

const paidOrders = [];

// Step 1 — Check Order
function checkOrder(orderId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let order = orders.find(function(item) {
                return item.id === orderId;
            });

            if (!order) {
                reject("Order not found!");
            } else if (!order.available) {
                reject("Product is not available!");
            } else {
                resolve(order);
            }
        }, 1000);
    });
}

// Step 2 — Process Payment
function processPayment(order) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            let alreadyPaid = paidOrders.find(function(item) {
                return item.id === order.id;
            });

            if (alreadyPaid) {
                reject("Order already paid!");
            } else if (userBalance < order.price) {
                reject("Insufficient balance!");
            } else {
                userBalance -= order.price;
                paidOrders.push(order);

                resolve(order);
            }
        }, 2000);
    });
}

// Step 3 — Generate Receipt
function generateReceipt(order) {
    return new Promise(function(resolve) {
        setTimeout(function() {
            let receipt = {
                message: "Payment successful!",
                orderId: order.id,
                product: order.product,
                price: order.price,
                remainingBalance: userBalance
            };

            resolve(receipt);
        }, 1000);
    });
}

// Main Function
async function completePurchase(orderId) {
    try {
        let order = await checkOrder(orderId);

        let payment = await processPayment(order);

        let receipt = await generateReceipt(payment);

        console.log("Receipt:", receipt);
        console.log("Remaining Balance:", userBalance);

    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("Purchase process completed!");
    }
}

// Run
completePurchase(101);

// Other tests:
// completePurchase(102);
// completePurchase(999);

// Balance test:
// userBalance = 100;
// completePurchase(103);

// Repeated payment test:
// completePurchase(101);