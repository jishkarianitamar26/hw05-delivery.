 HW05 - Delivery 

 Description
This program calculates delivery fees based on the order total, delivery distance, and if the user has a membership.

 Delivery Rules
- Members get free delivery.
- Orders of 50 GEL or above get free delivery.
- Orders smaller than 50GEL pay 3 GEL + 0.5 GEL per kilometer for delivery.

 Test Cases

 Test 1 - Member
- Order: 42 GEL
- Distance: 6 km
- Member: true
- Output: Your order total is 42 GEL. Delivery is free!

 Test 2 - Large order
- Order: 65 GEL
- Distance: 6 km
- Member: false
- Output: Your order total is 65 GEL. Delivery is free!

 Test 3 - Small order, far distance
- Order: 42 GEL
- Distance: 10 km
- Member: false
- Output: Your order total is 42 GEL. Delivery costs 8 GEL.

 Program Output

Your order total is 42 GEL. Delivery costs 6 GEL.

Your order total is 42 GEL. Delivery is free!

Your order total is 65 GEL. Delivery is free!

Your order total is 42 GEL. Delivery costs 8 GEL.

Error

- Error type: SyntaxError
- Cause: Did not close a template literal with a backtick. ``
- Solution: I added the missing backtick and tried to run it again.
