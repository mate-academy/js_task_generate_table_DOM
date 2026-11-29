'use strict';

const tbl = document.querySelector('.dashboard');

import('./lib/people.json').then((data) => {
  const people = Array.isArray(data) ? data : data.default;

  people.forEach((person) => {
    const row = document.createElement('tr');

    const nameCell = document.createElement('td');

    nameCell.textContent = person.name;

    const genderCell = document.createElement('td');

    if (person.sex === 'm') {
      genderCell.textContent = 'Male';
    } else {
      genderCell.textContent = 'Female';
    }

    const bornCell = document.createElement('td');

    bornCell.textContent = person.born;

    const diedCell = document.createElement('td');

    diedCell.textContent = person.died;

    const ageCell = document.createElement('td');

    ageCell.textContent = person.died - person.born;

    const centuryCell = document.createElement('td');

    centuryCell.textContent = Math.ceil(person.died / 100);

    row.append(nameCell, genderCell, bornCell, diedCell, ageCell, centuryCell);

    tbl.append(row);
  });
});
