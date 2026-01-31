/**********************************************************/
    //  Funktioner i JavaScript...
/**********************************************************/

/*
  Funktioner/metoder är ett sätt att gruppera logik/kod
  som vi återanväda vid behov någon annanstans...

  Har vi 3 olika sätt att skapa funktioner i JavaScript!
  1. Functions Declarations   
  2. Functions Expression
  3. Arrpw Functions
*/

// FUNCTION DECLARATIONS...
// Detta fungerar tack vare JavaScript Hoisting...
writeToLog();

// Kallas även för namngiven funtion...
// Obsarvera att detta är en funtion som INTE returnerar något
function writeToLog(){
    console.log('Detta är ett meddelande ifrån funktionen writeToLog');
}

writeToLog();

function writeToLogWithArguments(message){
    console.log('Här kommer meddelande: ${message}');
}

writeToLogWithArguments('Hej på Er!')

// Skapa en funktin som returnerar något...
function sayHello(name) {
    return 'Hej på dig ${name}';
}

// När en funiton returnerar ett värde
// Behöver vi fånga upp det resultatet i en variabel..
const result1 = sayHello ("Erik");
console.log(result1);
const result2 = sayHello ("Eva");
console.log(result2);
const result3 = sayHello ("Olle");
console.log(result3);
const result4 = sayHello ("Ahmed");
console.log(result4);

/* Function Expression */
// Kallas oftat för anonym funktion..

// Detta fungerar inte!!!
// En anonym funktion(functin Expression) blir inte hoistad!!!
// const newMovie = addMovie('The Batman');
// console.log(newMovie);


const addMovie = function (title) {
    return `Sparar filmen ${title} till databasen`;
};
console.log(addMovie);
const result = addMovie('The Bucket List');
console.log(result);

/* Arrow functions...*/
// Vi fick detta i och med ES6
// Om vi har ett argument behövs inte paranteset...
// Om vi inte har några argument MÅSTE vi ha paranteser..
// Om vi har fler argument än ett MÅSTE vi ha paranteser...
const removeMovie = title => {
    return `Tar bort filmen ${title} från databasen`;
};

console.log(removeMovie);
console.log(removeMovie('The Bucket List'));
