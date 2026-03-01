let name = "John",
  surname = "Johnson";
let user = {
  name,
  surname,
  get fullName() {
    return `${name} ${surname}`;
  },
  set fullName(newFullName) {
    [this.name, this.surname] = newFullName.split(" ");
  },
  get userName() {
    return this.name;
  },
  set userName(newName) {
    this.name = newName;
  },
  get userSurname() {
    return this.surname;
  },
  set userSurname(newSurname) {
    this.surname = newSurname;
  },
};
console.log(user.fullName); // John Johnson

user.fullName = "Nicole Kidman";

console.log(user.fullName);

console.log(user.userSurname);
