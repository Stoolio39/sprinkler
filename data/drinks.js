// Classic cocktail recipes. Measures in millilitres; quantities follow widely used classic specifications.
window.SPRINKLER_DRINKS = [
  {
    name: "Bellini",
    base: "Sparkling wine",
    glass: "Champagne flute",
    ingredients: ["100 ml Prosecco", "50 ml white peach purée"],
    method: "Pour the peach purée into a chilled flute. Top gently with Prosecco and stir lightly.",
    garnish: "None",
    note: "Created at Harry's Bar in Venice and named after the Venetian Renaissance painter Giovanni Bellini."
  },
  {
    name: "Negroni",
    base: "Gin",
    glass: "Old fashioned (rocks) glass",
    ingredients: ["30 ml gin", "30 ml Campari", "30 ml sweet red vermouth"],
    method: "Pour all ingredients into a rocks glass filled with ice and stir.",
    garnish: "Half an orange slice",
    note: "An Italian aperitivo classic associated with Florence."
  },
  {
    name: "Aperol Spritz",
    base: "Sparkling wine",
    glass: "Large wine glass",
    ingredients: ["90 ml Prosecco", "60 ml Aperol", "30 ml soda water"],
    method: "Fill the glass with ice. Add Prosecco, then Aperol, then a splash of soda. Stir gently.",
    garnish: "Orange slice",
    note: "The 3 : 2 : 1 ratio is easy to remember."
  },
  {
    name: "Dry Martini",
    base: "Gin",
    glass: "Chilled martini (cocktail) glass",
    ingredients: ["60 ml gin", "10 ml dry vermouth"],
    method: "Stir both ingredients with ice in a mixing glass until well chilled. Strain into the chilled glass.",
    garnish: "Lemon twist or green olive",
    note: "Reduce the vermouth for a drier martini."
  },
  {
    name: "Manhattan",
    base: "Whiskey",
    glass: "Chilled cocktail glass",
    ingredients: ["50 ml rye whiskey", "20 ml sweet red vermouth", "1 dash Angostura bitters"],
    method: "Stir all ingredients with ice in a mixing glass. Strain into the chilled glass.",
    garnish: "Cocktail cherry",
    note: "Bourbon may replace rye for a sweeter drink."
  },
  {
    name: "Old Fashioned",
    base: "Whiskey",
    glass: "Old fashioned (rocks) glass",
    ingredients: ["45 ml bourbon or rye whiskey", "1 sugar cube", "2–3 dashes Angostura bitters", "A few dashes plain water"],
    method: "Place the sugar cube in the glass, soak it with bitters and water, and muddle until dissolved. Add ice and the whiskey, then stir.",
    garnish: "Orange zest and a cocktail cherry",
    note: "Stir slowly to dilute and chill the drink."
  },
  {
    name: "Daiquiri",
    base: "Rum",
    glass: "Chilled cocktail glass",
    ingredients: ["60 ml white rum", "20 ml fresh lime juice", "15 ml simple syrup"],
    method: "Shake all ingredients hard with ice. Double-strain into the chilled glass.",
    garnish: "Lime wheel (optional)",
    note: "Simple syrup is equal parts sugar and water, dissolved."
  },
  {
    name: "Mojito",
    base: "Rum",
    glass: "Highball glass",
    ingredients: ["45 ml white rum", "20 ml fresh lime juice", "6 mint leaves", "2 teaspoons sugar (or 15 ml simple syrup)", "Soda water to top"],
    method: "Gently muddle the mint with sugar and lime juice. Add rum and crushed ice, top with soda water and stir.",
    garnish: "Mint sprig and lime slice",
    note: "Press the mint lightly; tearing it releases bitterness."
  },
  {
    name: "Margarita",
    base: "Tequila",
    glass: "Margarita or coupe glass",
    ingredients: ["50 ml tequila", "20 ml triple sec", "15 ml fresh lime juice"],
    method: "Shake all ingredients with ice. Strain into a glass, rimmed with salt if desired.",
    garnish: "Salt rim and lime wedge",
    note: "Use 100% agave tequila for the best flavour."
  },
  {
    name: "Virgin Mojito",
    base: "Alcohol-free",
    glass: "Highball glass",
    ingredients: ["20 ml fresh lime juice", "6 mint leaves", "15 ml simple syrup", "Soda water to top"],
    method: "Gently muddle the mint with syrup and lime juice. Add crushed ice, top with soda water and stir.",
    garnish: "Mint sprig and lime slice",
    note: "All the freshness, no alcohol."
  },
  {
    name: "Peach Bellini (alcohol-free)",
    base: "Alcohol-free",
    glass: "Champagne flute",
    ingredients: ["50 ml white peach purée", "100 ml chilled sparkling water or alcohol-free sparkling wine"],
    method: "Pour the purée into a chilled flute and top gently with the sparkling liquid. Stir lightly.",
    garnish: "None",
    note: "A Venetian classic for every guest."
  },
  {
    name: "Gin and Tonic",
    base: "Gin",
    glass: "Highball or balloon glass",
    ingredients: ["50 ml gin", "100–150 ml chilled tonic water"],
    method: "Fill the glass with ice, add the gin and top with tonic. Stir once, gently.",
    garnish: "Lime or lemon wedge",
    note: "Plenty of ice keeps the drink colder and less diluted."
  },
  {
    name: "Tom Collins",
    base: "Gin",
    glass: "Collins glass",
    ingredients: ["45 ml gin", "30 ml fresh lemon juice", "15 ml simple syrup", "60 ml soda water"],
    method: "Shake the gin, lemon and syrup with ice. Strain into an ice-filled glass and top with soda.",
    garnish: "Lemon slice and cocktail cherry",
    note: "The glass is named after the drink."
  },
  {
    name: "French 75",
    base: "Sparkling wine",
    glass: "Champagne flute",
    ingredients: ["30 ml gin", "15 ml fresh lemon juice", "15 ml simple syrup", "60 ml Champagne"],
    method: "Shake the gin, lemon and syrup with ice. Strain into the flute and top with Champagne.",
    garnish: "Lemon twist",
    note: "Named after the French 75 mm field gun of the First World War."
  },
  {
    name: "Boulevardier",
    base: "Whiskey",
    glass: "Old fashioned (rocks) glass",
    ingredients: ["45 ml bourbon or rye whiskey", "30 ml Campari", "30 ml sweet red vermouth"],
    method: "Stir all ingredients with ice in a mixing glass. Strain into a rocks glass over fresh ice.",
    garnish: "Orange zest",
    note: "A Negroni's cousin, with whiskey in place of gin."
  },
  {
    name: "Whiskey Sour",
    base: "Whiskey",
    glass: "Old fashioned (rocks) glass",
    ingredients: ["45 ml bourbon", "25 ml fresh lemon juice", "20 ml simple syrup", "15 ml egg white (optional)"],
    method: "If using egg white, shake everything without ice first, then shake again with ice. Strain over fresh ice.",
    garnish: "Orange slice and cocktail cherry, or a few drops of Angostura bitters on the foam",
    note: "The egg white gives a silky texture and foam."
  },
  {
    name: "Mint Julep",
    base: "Whiskey",
    glass: "Julep cup or rocks glass",
    ingredients: ["60 ml bourbon", "8–10 mint leaves", "10 ml simple syrup", "Crushed ice"],
    method: "Gently press the mint with the syrup in the cup. Add the bourbon, pack with crushed ice and stir until the cup frosts. Top with more ice.",
    garnish: "Generous mint sprig",
    note: "The traditional drink of the Kentucky Derby."
  },
  {
    name: "Cosmopolitan",
    base: "Vodka",
    glass: "Chilled cocktail glass",
    ingredients: ["40 ml citrus vodka", "15 ml Cointreau", "15 ml fresh lime juice", "30 ml cranberry juice"],
    method: "Shake all ingredients with ice. Double-strain into the chilled glass.",
    garnish: "Lemon or orange twist",
    note: "Balance the cranberry so the drink is pink, not red."
  },
  {
    name: "Moscow Mule",
    base: "Vodka",
    glass: "Copper mug or highball glass",
    ingredients: ["45 ml vodka", "10 ml fresh lime juice", "120 ml ginger beer"],
    method: "Fill the mug with ice, add the vodka and lime, and top with ginger beer. Stir gently.",
    garnish: "Lime wedge",
    note: "A spicy ginger beer gives the best kick."
  },
  {
    name: "Espresso Martini",
    base: "Vodka",
    glass: "Chilled cocktail glass",
    ingredients: ["50 ml vodka", "30 ml coffee liqueur", "10 ml simple syrup", "30 ml freshly made espresso"],
    method: "Shake all ingredients very hard with ice to build a foam. Double-strain into the chilled glass.",
    garnish: "Three coffee beans",
    note: "Fresh, hot espresso helps create the crema on top."
  },
  {
    name: "Bloody Mary",
    base: "Vodka",
    glass: "Highball glass",
    ingredients: ["45 ml vodka", "90 ml tomato juice", "15 ml fresh lemon juice", "2–3 dashes Worcestershire sauce", "Tabasco to taste", "Pinch of celery salt and black pepper"],
    method: "Stir all ingredients gently with ice (or roll between two shakers). Strain into an ice-filled glass.",
    garnish: "Celery stick and lemon wedge",
    note: "Most Worcestershire sauce contains anchovies; use a vegetarian version if needed."
  },
  {
    name: "Piña Colada",
    base: "Rum",
    glass: "Hurricane or highball glass",
    ingredients: ["50 ml white rum", "30 ml coconut cream", "50 ml pineapple juice"],
    method: "Blend with a cup of crushed ice until smooth, or shake hard with ice and strain over crushed ice.",
    garnish: "Pineapple wedge and cocktail cherry",
    note: "Puerto Rico's national drink."
  },
  {
    name: "Paloma",
    base: "Tequila",
    glass: "Highball glass",
    ingredients: ["50 ml tequila", "10 ml fresh lime juice", "Pinch of salt", "100 ml pink grapefruit soda"],
    method: "Add the tequila, lime and salt to an ice-filled glass (rim it with salt if you like). Top with grapefruit soda and stir.",
    garnish: "Grapefruit or lime wedge",
    note: "Very popular in Mexico, and easy to make at home."
  },
  {
    name: "Sidecar",
    base: "Brandy",
    glass: "Chilled cocktail glass",
    ingredients: ["50 ml cognac", "20 ml triple sec", "20 ml fresh lemon juice"],
    method: "Shake all ingredients with ice. Strain into the chilled glass, rimmed with sugar if desired.",
    garnish: "Orange twist (optional sugar rim)",
    note: "A classic sour from the years after the First World War."
  },
  {
    name: "Pisco Sour",
    base: "Brandy",
    glass: "Old fashioned glass or coupe",
    ingredients: ["60 ml pisco", "30 ml fresh lime juice", "20 ml simple syrup", "1 egg white"],
    method: "Shake everything without ice, then again with ice. Strain into the glass.",
    garnish: "A few drops of Angostura bitters on the foam",
    note: "Pisco is a grape brandy; both Peru and Chile claim the drink."
  },
  {
    name: "Caipirinha",
    base: "Cachaça",
    glass: "Old fashioned (rocks) glass",
    ingredients: ["50 ml cachaça", "½ lime, cut into wedges", "2 teaspoons sugar"],
    method: "Muddle the lime wedges with the sugar in the glass. Fill with crushed ice, add the cachaça and stir.",
    garnish: "Lime wedge",
    note: "Brazil's national cocktail; cachaça is distilled from sugarcane juice."
  },
  {
    name: "Virgin Mary",
    base: "Alcohol-free",
    glass: "Highball glass",
    ingredients: ["150 ml tomato juice", "15 ml fresh lemon juice", "2–3 dashes Worcestershire sauce", "Tabasco to taste", "Pinch of celery salt and black pepper"],
    method: "Stir all ingredients with ice and strain into an ice-filled glass.",
    garnish: "Celery stick and lemon wedge",
    note: "A Bloody Mary without the vodka. Use vegetarian Worcestershire sauce if needed."
  },
  {
    name: "Shirley Temple",
    base: "Alcohol-free",
    glass: "Highball glass",
    ingredients: ["150 ml ginger ale", "15 ml grenadine", "Squeeze of lime (optional)"],
    method: "Fill the glass with ice, pour in the ginger ale, then add the grenadine so it sinks. Stir lightly.",
    garnish: "Maraschino cherry",
    note: "A classic alcohol-free drink named after the child film star."
  },
  {
    name: "Ginger and Lime Cooler",
    base: "Alcohol-free",
    glass: "Highball glass",
    ingredients: ["20 ml fresh lime juice", "15 ml simple syrup", "4 mint leaves", "120 ml ginger beer"],
    method: "Gently press the mint with the lime and syrup. Add ice, top with ginger beer and stir.",
    garnish: "Lime wheel and mint sprig",
    note: "Refreshing, spicy and alcohol-free."
  }
];
