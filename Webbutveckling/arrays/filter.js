/**************************************************************************/
//  Array.filter...
/**************************************************************************/
const numbers = [1,2,3,4,5,6,7,8,9,10];
// Filter funktionen behöver ett predicate/vikor men 
// uttryck som en funktion...
// Hämta alla jämna tal och placera dem i en ny array...
// Det omoderna sättet...
const evenNumbers = [];
// numbers.forEach(function()[])
numbers.forEach((number) => {
    if (number % 2 === 0) {
    evenNumbers.push(number)
    }
});

console.log(numbers);
console.log(evenNumbers);


// 2. Mer modern sätt att göra 
// const evenNumberFilterad = numbers.filter(number => {
//     return number % 2 === 0;
// });

const evenNumberFilterad = numbers.filter(number => number % 2 === 0);

console.log(numbers);
console.log(evenNumberFilterad);

/**************************************************************************/
// Ett mer verkighetstroget exempel...
console.log(vehicles);

const mercedes = vehicles.filter((vehicle) => {
    return vehicle.manufacturer.toLowerCase() === 'mercedes';
});

console.log("Mercedes bilar i lager:", mercedes);

// Hämta ut alla bilar om det finns som inte är äldre än 10 år...
const interesting = vehicles.filter((vehicle) => vehicle.modelYear > 2015)
console.log(interesting);

// Hämta ut alla bilar om det finns som har gått maximalt 10000 mil...
const lowMileage = vehicles.filter((vehicle) => vehicle.mileage <= 100000)
console.log(lowMileage);

// Hämta ut alla bilar som uppfyller ovanstående krav...
const prospects = vehicles.filter((vehicle) => vehicle.modelYear >= 2015 && vehicle.mileage <= 100000);
console.log(prospects);


// /*---BadWay-----SKA EJ SKRIVAS PÅ DET SÄTTET----- */
// // const badWay = [];
// // vehicles.forEach(vehicle => {
// //     if(vehicle.modelYear >= 2015 && vehicle.mileage <= 100000) {
// //         badWay.push(vehicle)
// //     }
// // })
// // console.log("BAD WAY", badWay);