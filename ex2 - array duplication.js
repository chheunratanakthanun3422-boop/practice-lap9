// 1. We are managing a data structure of students - representing a student with 'firstName', 'lastName', 'batch', and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student given their firstName, lastName, and batch.
// 3. However, some students have the same first name !
// 4. To fix this bug, we added 2 properties: lastName and batch (given a firstName + lastName + batch we do not expect duplication)

const STUDENTS_DATA = [
  { firstName: "An", lastName: "Nguyen", batch: 1, age: 20 },
  { firstName: "Bình", lastName: "Tran", batch: 1, age: 22 },
  { firstName: "Cẩm", lastName: "Le", batch: 2, age: 21 },
  { firstName: "An", lastName: "Pham", batch: 1, age: 19 }, // Same first name, different lastName
];

/**
 * Update 1 student age, given firstName, lastName, and batch
 * @param {string} firstName - the student first name
 * @param {string} lastName - the student last name
 * @param {number|string} batch - the student batch
 * @param {number} newAge - the student new age
 */
function updateStudentAge(firstName, lastName, batch, newAge) {
  const student = STUDENTS_DATA.find(
    (s) =>
      s.firstName === firstName &&
      s.lastName === lastName &&
      s.batch === batch
  );

  if (student) {
    student.age = newAge;
  }
}

// 1 - Update An Pham (batch 1) age to 30
updateStudentAge("An", "Pham", 1, 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));