
let procurementRecords = [
  { id: 1, dealerName: "hiba", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6600000, procurementDate: new Date() },
  { id: 2, dealerName: "Adna", produceType: "Maize", tonnageInKgs: 900, costInUgx: 4320000, procurementDate: new Date() },
  { id: 3, dealerName: "hiba", produceType: "G-nuts", tonnageInKgs: 1500, costInUgx: 10800000, procurementDate: new Date() },
  { id: 4, dealerName: "Brenda", produceType: "Soybeans", tonnageInKgs: 1100, costInUgx: 6380000, procurementDate: new Date() },
  { id: 5, dealerName: "Dana", produceType: "Cow peas", tonnageInKgs: 800, costInUgx: 4800000, procurementDate: new Date() },
  { id: 6, dealerName: "Amal", produceType: "Beans", tonnageInKgs: 1400, costInUgx: 7700000, procurementDate: new Date() }
];

// map
let recordsWithCostPerKg = procurementRecords.map(record => ({
  ...record,
  costPerKg: record.costInUgx / record.tonnageInKgs
}));

// filter
let qualifiedRecords = procurementRecords.filter(r => r.tonnageInKgs >= 1000);
console.log(qualifiedRecords);
console.log("Qualified count:", qualifiedRecords.length);

// reduce
let totals = procurementRecords.reduce(
  (acc, r) => {
    acc.totalTonnage += r.tonnageInKgs;
    acc.totalCost += r.costInUgx;
    return acc;
  },
  { totalTonnage: 0, totalCost: 0 }
);

console.log(`Total Tonnage: ${totals.totalTonnage}`);
console.log(`Total Cost: ${totals.totalCost}`);

// Set
function getUniqueDealers(records) {
  return [...new Set(records.map(r => r.dealerName))];
}

console.log(getUniqueDealers(procurementRecords));

// Authorization Set
let authorizedRoles = new Set(["Manager", "Director"]);

function isAuthorizedForProcurement(userRole) {
  return authorizedRoles.has(userRole);
}

// Map
let kglPriceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

function calculateSaleTotal(produceName, tonnageInKgs) {
  if (!kglPriceList.has(produceName)) return "Price not found";
  return kglPriceList.get(produceName) * tonnageInKgs;
}

// Iterate Map
let prices = [];
for (let [produce, price] of kglPriceList) {
  console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
  prices.push(price);
}

let highestPrice = prices.reduce((max, p) => Math.max(max, p), 0);
console.log("Highest price:", highestPrice);