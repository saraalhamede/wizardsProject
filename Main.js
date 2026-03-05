const Wizard = require("./Wizard.js");
const Duel = require("./Duel.js");

const wizard1 = new Wizard("Harry Potter", 100, 50);
const wizard2 = new Wizard("Hermione Granger", 100, 50);
const duel = new Duel();
duel.start(wizard1, wizard2);
