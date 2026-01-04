  // Part A: Functions

function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

// Arrow function
const validateBuyerName = (buyerName) => {
  return buyerName && buyerName.length >= 2;
};

// Switch-based authorization
function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}

   // Part B: Object Creation

function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(1000 + Math.random() * 9000),
    produceName: produceName,
    tonnageInKgs: tonnage,
    buyerName: buyerName,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

// Create record
let salesRecord = createSalesRecord("Beans", 1200, "John Doe", 600000);

// Object manipulation
salesRecord.branch = "Maganjo";
salesRecord.isCreditSale = true;
salesRecord["dueDate"] = new Date("2026-01-31");

// Object keys
console.log(Object.keys(salesRecord));

// for...in loop
for (let key in salesRecord) {
  console.log(`Property: ${key}, Value: ${salesRecord[key]}`);
}

  // Part C: Loops & Data Processing

// Weekly tonnage
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let total = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
  total += weeklyTonnage[i];
}

let average = total / weeklyTonnage.length;

console.log(`Total Weekly Tonnage: ${total}`);
console.log(`Average Daily Tonnage: ${average}`);

// Credit sales count
let salesRecords = [
  createSalesRecord("Beans", 1000, "A", 500000),
  createSalesRecord("Maize", 1500, "B", 700000),
  createSalesRecord("Soybeans", 900, "C", 400000),
  createSalesRecord("G-nuts", 2000, "D", 900000),
  createSalesRecord("Cow peas", 800, "E", 350000)
];

salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;

for (let record of salesRecords) {
  if (!record.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);

// Inventory check
let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}