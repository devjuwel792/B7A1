
## How do the four pillars of OOP—Inheritance, Polymorphism, Abstraction, and Encapsulation—help manage logic and reduce complexity in large-scale TypeScript projects?

1. Inheritance
Inheritance enables one class to inherit attributes and functions from another class. In this way, code reuse becomes possible.

TypeScript
class Animal {
  move() { console.log("Moving..."); }
}
class Dog extends Animal {
  bark() { console.log("Woof!"); }
}
2. Encapsulation
Encapsulation ensures that the internal representation of an object cannot be accessed from outside; instead, only some of its components are accessible through the use of access modifiers such as private, protected, and public. 

3. Polymorphism
Polymorphism facilitates the treatment of objects belonging to various classes as if they were objects of a common superclass by implementing method overriding.

4. Abstraction
Abstraction refers to hiding unnecessary complexity by showing only what is necessary about the object. We can achieve this in TypeScript by using abstract classes or interfaces.