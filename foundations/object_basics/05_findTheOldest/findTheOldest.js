const findTheOldest = function (peopleArr) {
  let oldest = { age: 0 };
  for (person of peopleArr) {
    let lastDate =
      'yearOfDeath' in person ? person.yearOfDeath : new Date().getFullYear();
    let age = lastDate - person.yearOfBirth;
    if (age > oldest.age) {
      oldest.name = person.name;
      oldest.age = age;
    }
  }
  return oldest;
};

// Do not edit below this line
module.exports = findTheOldest;
