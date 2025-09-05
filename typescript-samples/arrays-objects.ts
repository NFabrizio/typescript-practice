let hobbies = ['sports', 'cooking'];

hobbies.push('13');
// hobbies.push(13);

// let users: (string | number)[];
let users: Array<string | number>;

users = [1, 'Max'];
users = [5, 2];
users = ['Max', 'Anna'];
// users = [true, {}];

let possibleResults: [number, number]; // [1, -1]

possibleResults = [1, -1];
// possibleResults = [5, 10, 12];

let user: {
    name: string,
    age: number | string,
    hobbies: string[],
    role: {
        description: string,
        id: number
    }
} = {
    name: 'Bob',
    age: 15,
    hobbies: [],
    role: {
        description: 'N/A',
        id: 5
    }
};

let val : {} = 'some value'; // {} type means any non-null value

let data: Record<string, number | string>;

data = {
    1: 'some attribute value',
    name: 'George',
    age: 26,
    // isValid: false
};