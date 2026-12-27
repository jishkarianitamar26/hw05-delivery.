// delvery.js Calculates delivery fees based on the order total, distance and if the user has a memberhsip.
// Rules: Members and orders more than 50GEL or more get free delivery. Otherwise, smaller orders delivery costs 3GEL + 0.5GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 10;
const isMember = false;

// calculation 
const deliveryFee = 3 + 0.5 * distanceKm;

 // decision 
 let isFreeDelivery = false;

 if (isMember === true || orderTotal >=50) {  // only one condition needs to be true for a free delivery
 isFreeDelivery = true;
 } else {
    isFreeDelivery = false;                                    
 }

 // result
 if (isFreeDelivery === true) {
    console.log(`Your order total is ${orderTotal} Gel. Delivery is free!`);
 } else {
    console.log(`Your order total is ${orderTotal} GEL. Delivery costs ${deliveryFee} GEL.`);
 }
