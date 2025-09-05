function add(a: number, b: number): number {
    return a + b;
}

function log(message: string): void {
    console.log(message);
}

function logAndThrow(message: string): never {
    console.log(message);
    throw new Error(message);
}

function performTask(cb: (msg: string) => void) {
    // ...
    cb('job complete');
}

performTask(log);

type User = {
    name: string,
    age: number | string,
    greet: () => string
}

let user: User = {
    name: 'Julie',
    age: 24,
    greet: () => 'hello'
}