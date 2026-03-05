class Wizard {
  #health;
  #mana;

  constructor(name, health, mana) {
    this.name = name;
    this.#health = health;
    this.#mana = mana;
  }
  isAlive() {
    return this.#health > 0;
  }
  takeDamage(damage) {
    this.#health -= damage;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }
  castSpell(opponent) {
    const manaCost = 10;
    const damage = 20;
    if (!this.isAlive()) {
      console.log(this.name + " is Dead");
      return;
    }
    if (this.#mana < manaCost) {
      console.log(this.name + " does not have enough mana to cast a spell.");
      return;
    }
    this.#mana -= manaCost;
    opponent.takeDamage(damage);
    console.log(
      this.name +
        " casts a spell on " +
        opponent.name +
        " for " +
        damage +
        " damage.",
    );
  }
  showStatus() {
    console.log(
      this.name + " - Health: " + this.#health + ", Mana: " + this.#mana,
    );
  }
}

module.exports = Wizard;
