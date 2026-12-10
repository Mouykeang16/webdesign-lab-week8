// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An",   lastName: "Ly",  batch: 2024, age: 20 },
  { firstName: "Bình", lastName: "Tran", batch: 2024, age: 22 },
  { firstName: "Cẩm",  lastName: "Dy",   batch: 2025, age: 21 },
  { firstName: "An",   lastName: "Chan", batch: 2025, age: 19 },
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {string} lastName
 * @param {number} batch
 * @param {number} newAge
 */
function updateStudentAge(firstName, lastName, batch, newAge) {
  let student = STUDENTS_DATA.find(
    (s) => s.firstName === firstName &&
           s.lastName === lastName &&
           s.batch === batch
  );
  if (student) {
    student.age = newAge;
  }
}

// 1 - Update An age to 30
updateStudentAge("An", "Ly", 2024, 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
