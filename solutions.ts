// problem 1
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((n) => n % 2 == 0);
};

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

//problem 2
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};

console.log(reverseString("typescript"));

//problem 3
type StringOrNumber = string | number;
const checkType = (value: StringOrNumber): "String" | "Number" => {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
};
console.log(checkType("Hello"));
console.log(checkType(42));

//problem 4

const user = { id: 1, name: "John Doe", age: 21 };

type getProperty = <T, K extends keyof T>(object: T, key: K) => T[K];

const getProperty: getProperty = (object, key) => {
  return object[key];
};

console.log(getProperty(user, "name"));

// problem 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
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
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails = (): string => {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  };
}

const student = new Student("Alice", 20, "A");
console.log(student.getDetails());

// problem 7
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((value) => arr2.includes(value));
};

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
