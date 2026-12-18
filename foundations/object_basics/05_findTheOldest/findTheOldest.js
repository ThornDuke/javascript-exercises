const findTheOldest = function (peopleArr) {
  let maxAge = peopleArr.reduce((oldest, current) => {
    let lastDate =
      'yearOfDeath' in current ? current.yearOfDeath : new Date().getFullYear();
    const currentAge = lastDate - current.yearOfBirth;
    oldest = oldest > currentAge ? oldest : currentAge;
    return oldest;
  }, 0);
  let oldest = peopleArr.find(
    (person) => person.yearOfDeath - person.yearOfBirth === maxAge,
  );
  return oldest;
};

// Do not edit below this line
module.exports = findTheOldest;
