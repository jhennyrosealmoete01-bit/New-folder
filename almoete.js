const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

allStudent =
[...sectionA, ...sectionB, "Faith"]
console.log("All Student:",allStudent);

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  }
};

const  { brand, model, year, owner } = car;
const {name, age } = owner;

console.log(`car: ${brand} ${model} ${year} `)
console.log(`owner: ${name}'age ${age}`);

const grades = [75, 80, 90];
const updatedGrades = grades.map(grade => grade + 5);
console.log("Updated Grades:", updatedGrades);