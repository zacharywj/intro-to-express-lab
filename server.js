// setting up our Express server:
const express = require("express"); // importing Express
const app = express(); // creating Express application

app.listen(3000, () => { // starting server on port 3000
    console.log(`Listening on port 3000.`) // console log to verify
});



// "1. Be Polite, Greet the User"
app.get('/greetings/:username', (req, res) => {
    const username = req.params.username;
    res.send(`Hello! We meet at last, ${username}.`)
}); // route for greeting user by the username specified in URL @ localhost:3000/greetings/<username>



// "2. Rolling the Dice"
app.get('/roll/:number', (req, res) => {
    const number = req.params.number; // get the number from the URL parameter 
    if (isNaN(number)) { // check if the parameter is actually a number
        res.send(`You must specify a number in order to roll the dice...`); // respond with an error message if it is not
    } else {
        const roll = Math.floor(Math.random() * (parseInt(number) + 1)); // generate a random number between 0 and the given number from the URL parameter
        res.send(`You rolled a ${roll}.`); // respond with the rolled number
    }
});



// "3. I Want THAT One!"
// data array provided by the lab example:
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  app.get('/collectibles/:index', (req, res) => {
    const index = req.params['index']; // get the index from the URL parameter
    if (index < 0 || index >= collectibles.length) { // check if given index is valid
        res.send(`This item is not yet in stock. Check back soon!`); // respond with error message given by lab example    
    } else {
        const item = collectibles[index]; // get the item from the data array using specified index
        res.send(`Ah, it is the ${item.name} you desire? For a mere $${item.price}, it can be yours!`); // response using item name and price properties array
    }
  });


// "4. Filter Shoes by Query Parameters"
// data array provided by the lab example:
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

app.get('/shoes', (req, res) => {
    const min = req.query['min-price']; 
    const max = req.query['max-price'];
    const type = req.query.type;
    // initialized above variables to hold query parameter values

    let filteredShoes = shoes; // initialize filteredShoes with all shoes (displays all shoes in the case of no query parameters applied)

    if (min) { // if a minimum price query parameter is specified:
        filteredShoes = filteredShoes.filter(shoe => shoe.price >= min); // filters the list of shoes and excludes those below that min value
    }
    if (max) { // if a maximum price query parameter is specified:
        filteredShoes = filteredShoes.filter(shoe => shoe.price <= max); // filters the list of shoes and excludes those above that max value
    }
    if (type) { // if a shoe type query parameter is specified:
        filteredShoes = filteredShoes.filter(shoe => shoe.type === type); // filters the list of shoes and only includes those of the specified type
    }
    res.send(filteredShoes); // sends the filtered list of shoes as the response
})





