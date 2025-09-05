const inputElement = document.getElementById('username');

// console.log(inputElement.value);

// Type narrowing
if (!inputElement) {
    throw new Error('Element not found.');
}

console.log(inputElement.value);

const inputElement2 = document.getElementById('age')!; // ! tells Typescript to ignore the null check

console.log(inputElement2.value);

const inputElement3 = document.getElementById('address') as HTMLInputElement | null; // Typecasting

console.log(inputElement3?.value);
