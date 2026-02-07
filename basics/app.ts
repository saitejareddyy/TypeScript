//*Basic Types
// .Primitive types (number, string , boolean)
// .Arrays
// .Tuples
// .Enums
// .Any unknown, Void, Null, undefined, Never

//[] {} () => reference types

// let a = 69;
// a = "sai"; -> Error

// let arr: [string, number] = ["sai", 1] -> tuple 

//*enumerations
// enum UserRoles{
//     admin = "admin",
//     guest = "guest",
//     super_admin = "super_admin"
// }


//* null
// let a: null | string;
// a = "sai"

// let b:undefined; 

//* never
// function abdc(): never{
//     while(true) {}
// }

// abdc();
// console.log("sai");


//* Type Inference
    //* understanding type inference\
        // let a = 12;
    //* Type annotations
        // let a: number 


// *Interfaces and Type Aliases
    //* .Defining interfaces
    //* .using interfaces to define object shapes
    //* .Extending Interfaces
    //* .Type aliases
    //* .Intersection Types

// interface User {
//     name: string,
//     email: string,
//     password: string,
//     gender?: string // important : not_mandatory
// }

// function abcd(obj: User): void{
//     console.log(obj.password);
// }

// abcd({name: "sai", email: "sai@gmail.com", password: "5173"});
// abcd({name: "sai", email: "sai@gmail.com", password: "5173", gender: "male"});


//*Extending interface

// interface User{
//     name: string,
//     email: string,
//     password: string
// }

// interface Admin extends User{
//     admin: boolean
// }

// function abcd(obj: Admin){

// }


//* Question

// interface User{
//     name: string
// }

// interface User{
//     email: string
// }

//  both interfaces combine together into single User interface

// function abcd(obj: User){
//     console.log(obj.email);
//     console.log(obj.name);
// }

//* Type Aliases

// type sankhya = number;
// let a: sankhya;

// type value = number | null | string;
// let b: value;

//* Intersection types

// let a: string | number;

// type User = {
//     name: string,
//     email: string
// }

// type Admin = User & {
//     getDetails(user: string): void
// }


//* Classes and Objects 
    // Class defination
    // Constructor
    // Access modifer (public, private, protected)
    // Readonly properties 
    // Optional Properties 
    // Parameter Properties 
    // Getters and Setters 
    // Static members
    // Abstract classes and methods


//* Class

// class Device{
//     name = 'lg';
//     price = 12000;
//     category = "digital"
// }

// let d1 = new Device();
// let d2 = new Device();


//* Constructor

// class Bottle{
//     public radius: number;
//     public price: number;
//     public color: string;

//     constructor(radius: number, price: number, color: string){
//         this.radius = radius;
//         this.price = price;
//         this.color = color
//     }
// }

// let b1 = new Bottle(12, 120, "pink");
// let b2 = new Bottle(20, 220, "light_blue");

//* Getters and Setters

//* Method 1:

// class Student{
//     constructor(public name: string, public age: number){ }
    
//     get_name(): string {
//         return this.name
//     }

//     set_name(newName: string): void {
//         this.name = newName
//     }
// }

// let s1 = new Student("teja", 22);
// console.log(s1.get_name());
// s1.set_name("munna");
// console.log(s1.get_name());

//* Method 2 :

// class Student{
//     constructor(public _name: string, public age: number){ }
    
//     get name(): string {
//         return this._name
//     }

//     set name(newName: string) {
//         this._name = newName
//     }
// }

// let s1 = new Student("teja", 22);
// console.log(s1.name);
// s1.name = "munna";
// console.log(s1.name)


//* Static 

// class React{
//     static version = 19;
// }

// console.log(React.version);

