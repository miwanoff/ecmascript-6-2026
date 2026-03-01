class User {
  #age;

  constructor(firstName, lastName, age) {
    this.#age = age;
    this.firstName = firstName;
    this.lastName = lastName;
    // this.getAge = () => this.#age;
  }

  get getAge() {
    if (this.#age < 0) {
      return "?";
    }

    return this.#age;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

let user = new User("Ann", "John", -15);
console.log(user.getAge);
console.log(user.fullName);
// console.log(this.#age)

