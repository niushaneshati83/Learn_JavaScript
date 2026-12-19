let get_price = +prompt("enter your price")
let get_discount = +prompt("enter your discount")
let price_after_discount = get_price - (get_price * (get_discount/100))
alert (price_after_discount)