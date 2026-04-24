// console.log(" I ");

// console.log(" eat ");

// console.log(" Ice Cream ");

// console.log("serving customer 1");

// This will be shown after 2 seconds

// setTimeout(()=>{
//   console.log("serving customer 2");
// },2000)

// console.log("serving customer 3")


let stocks = {
  Fruits: ["strawberry", "grapes", "banana", "apple"],
  liquid: ["water", "ice"],
  holder: ["cone", "cup", "stick"],
  toppings: ["chocolate", "peanuts"],
};

let order = (call_production) => {
  console.log("Order placed. Please call production");
  call_production();
};

// production function
let production = () => {
  console.log("Production has started");
};

// calling the function
order(production);