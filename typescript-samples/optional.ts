function generateError(msg?: string) { // Adding ? after arg lets Typescript know it is optional
    throw new Error(msg);
}

generateError();

type User = {
    name: string;
    age: number;
    role?: 'admin' | 'guest';
}

const myUser: User = {
    name: 'George',
    age: 35
};

let input = '';
const didProvideInput = input || false; // Evaluates to false
const didProvideInput2 = input ?? false; // Evaluates to empty string
