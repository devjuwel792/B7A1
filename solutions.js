"use strict";
// problem 1
const filterEvenNumbers = (numbers) => {
    return numbers.filter((n) => n % 2 == 0);
};
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));
//problem 2
const reverseString = (str) => {
    return str.split("").reverse().join("");
};
console.log(reverseString("typescript"));
const checkType = (value) => {
    if (typeof value === "string") {
        return "String";
    }
    else {
        return "Number";
    }
};
console.log(checkType("Hello"));
console.log(checkType(42));
//problem 4
const user = { id: 1, name: "John Doe", age: 21 };
const getProperty = (object, key) => {
    return object[key];
};
console.log(getProperty(user, "name"));
const toggleReadStatus = (book) => {
    return {
        ...book,
        isRead: true,
    };
};
const myBook = {
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};
console.log(toggleReadStatus(myBook));
// problem 6
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    grade;
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    getDetails = () => {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    };
}
const student = new Student("Alice", 20, "A");
console.log(student.getDetails());
// problem 7
const getIntersection = (arr1, arr2) => {
    return arr1.filter((value) => arr2.includes(value));
};
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
