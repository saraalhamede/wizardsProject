class Duel {
  start(w1, w2) {
    while (w1.isAlive() && w2.isAlive()) {
      w1.castSpell(w2);
      if (!w2.isAlive()) break;
      w2.castSpell(w1);
      w1.showStatus();
      w2.showStatus();
      console.log("-----------------------------");
    }
    if (w1.isAlive()) {
      console.log(w1.name + " wins the duel!");
    } else {
      console.log(w2.name + " wins the duel!");
    }
  }
}

module.exports = Duel;
