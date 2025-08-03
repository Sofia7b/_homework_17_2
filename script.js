class Coach {
  constructor(name, specializationOfWork, rating) {
    this.name = name;
    this.specializationOfWork = specializationOfWork;
    this.rating = rating;
  }
  displayInfo() {
    return `Coach: ${this.name}, specialization of work: ${this.specializationOfWork}, rating: ${this.rating}`;
  }
}
const coach1 = new Coach("John Doe", "Fitness", 4.7);
const coach2 = new Coach("Alice Smith", "Yoga", 4.9);
console.log(coach1.displayInfo());
console.log(coach2.displayInfo());
