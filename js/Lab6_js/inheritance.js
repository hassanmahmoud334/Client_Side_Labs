function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.sayHello = function() {
  console.log("Hi, I'm " + this.name);
};

function Student(name, age, grade) {
  Person.call(this, name, age);
  this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;
Student.prototype.study = function() {
  console.log(this.name + " is studying in grade " + this.grade);
};
var s1 = new Student("Hassan", 25, "5th Year");
s1.sayHello();
s1.study();
console.log(s1 instanceof Student);
console.log(s1 instanceof Person);