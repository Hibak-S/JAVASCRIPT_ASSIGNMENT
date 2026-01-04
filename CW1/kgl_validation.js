
   // Part A: Variable Declaration


// companyName does not change, so const is used
const companyName = "Karibu Groceries LTD";

// minimumTonnage is a fixed business rule
const minimumTonnage = 1000;

// isOperational represents system state (can change later)
let isOperational = true;

// managerName may be assigned later
let managerName;

// closedBranches explicitly holds no value
const closedBranches = null;

   // Part A: Type Checking

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);


  // Part B: String Manipulation


let dealerNameInput = " james BOND ";

// Remove whitespace
let trimmedName = dealerNameInput.trim();

// Convert to title case
let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);


   // Dealer Name Validation


if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}


   // Part C: Conditional Logic


let userRole = "Sales Agent";
let procurementTonnage = 1500;
let produceType = "Beans";
let costInUgx = "50000";

let numericCost = Number(costInUgx);

// Business rules
if (userRole === "Sales Agent") {
  console.error("Error: Sales Agents are not allowed to record produce entries.");
} else if (procurementTonnage < minimumTonnage) {
  console.log("Tonnage below minimum requirement.");
} else if (numericCost < 10000) {
  console.log("Cost does not meet minimum value.");
} else {
  console.log("All procurement rules satisfied.");
}

// Logical AND check
if (procurementTonnage >= 1000 && numericCost >= 10000) {
  console.log("Procurement record valid");
} else {
  console.log("Procurement record invalid");
}


  // Part D: Arrays

let kglProduce = ["Beans", "Grain Maize", "Cow peas", "G-nuts", "Soybeans"];

kglProduce.push("Green Peas");      // Add new produce
kglProduce.shift();                 // Remove oldest produce

let hasGnuts = kglProduce.includes("G-nuts");
console.log("G-nuts available:", hasGnuts);

console.log("Final Produce List:", kglProduce);
console.log("Total Produce Types:", kglProduce.length);

// Array merge
let branch2Produce = ["Maize", "Beans"];
let allProduce = kglProduce.concat(branch2Produce);

console.log("All Produce:", allProduce);