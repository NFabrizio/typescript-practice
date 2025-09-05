const userName = 'Bob';
let userName2 = 'Bob';

console.log(typeof userName);

type UserName = typeof userName; // Since userName is a const and can never change, Typescript sets type to 'Bob'
type UserName2 = typeof userName2; // Since userName2 can be changed, Typescript sets type to string

const settings = {
    difficulty: 'easy',
    minLevel: 10;
    didStart: false,
    players: ['John', 'Jane']
};

type Settings = typeof settings;

function loadData(settings: Settings) {
    // ...
}

loadData(settings);