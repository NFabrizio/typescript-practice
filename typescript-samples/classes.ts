// class User {
//     name: string;
//     age: number;

//     constructor(n: string, a: number) {
//         this.name = n;
//         this.age = a;
//     }
// }

class User {
    readonly hobbies: string[] = [];

    constructor(public name: string, private age: number) {}
}

const jane = new User('Jane', 24);
// console.log(jane.age);
console.log(jane.hobbies);
// jane.hobbies = ['reading'];