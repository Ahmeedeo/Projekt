/**************************************************************************/
// Egen sorteringsalgoritm (Customer sort)
/**************************************************************************/

const transactions = [3000, -250, 200, -50, 450, 2000, 1000]
console.log(transactions);
console.log(transactions.sort());

/*
    Vi kan skapa våra egna sorteringalgoritmer(comparer)...
    åsidosätte vi den inbyggda algoritmen

    sort funktionen tar alltid två argument (a respektiv b)

    om funktionens värde < (är mindre än) 0 så kommer a att komma före b
    om funktionens värde > (är större än) 0 så kommer b att komma före a
*/


// Sortera våra transaktioner i stigande ordning(ascendig)
// Detta omoderna sättet!
// transactions.sort(function(a, b) {
//     if(a > b) return 1;
//     if(a < b) return -1;
// });
transactions.sort((a, b) => {
    if(a > b) return 1;
    if(a < b) return -1;
});

console.log(transactions);

// Sortera i fallande ordning (descending)...
transactions.sort((a, b) => {
    if(a < b) return 1;
    if(a > b) return -1;
});

console.log(transactions);

// Stingande ordning...
transactions.sort((a, b) => a - b);   
// "Är samma sak som denna koden under"
// transactions.sort((a, b) => {
//     if(a > b) return 1;
//     if(a < b) return -1;
// })


// Fallande ordning...
transactions.sort((a, b) => b - a);
console.log(transactions);