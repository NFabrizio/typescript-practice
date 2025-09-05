let names: string[] = ['Bob', 'Julie'];
let names2: Array<string> = ['Bob', 'Julie']; // generic type Array<>

// Custom generic type
type DataStore<T> = {
    [key: string]: T;
};

let store: DataStore<string | boolean> = {};
store.name = 'Bob';
store.isInstructor = false;

let nameStore: DataStore<string> = {};

function merge<T>(a: T, b: T) {
    return [a, b];
}

const ids = merge<number>(1, 2);
const ids2 = merge(0, 10);

function merge2<T, U>(a: T, b: U) { // multiple generic types can be defined
    return [a, b];
}

const ids3 = merge2(0, 'Bob');

function mergeObj<T extends object, U extends object>(a: T, b: U) { // constraints can be defined for generics
    return { ...a, ...b};
}

const merged = mergeObj({ username: 'Bob' }, { age: 35 });

class User<T> {
    constructor(public id: T) {}
}

const user = new User('abc');