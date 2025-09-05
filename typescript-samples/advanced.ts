type DataStore = {
    [prop: string]: number | boolean; // Using square brackets around the property name allows the type to accept any property name
};

let store: DataStore = {};

store.id = 5;
store.isOpen = false;
// store.name = 'Bob';

let roles = ['admin', 'guest', 'editor'] as const; // as const forces Typescript to be more strict in the inferred type definition

const dataEntries: Record<string, number> = {
    entry1: 0.51,
    entry2: -1.23
};

// ...

dataEntries.entry3;

const dataEntries2 = {
    entry1: 0.51,
    entry2: -1.23
} satisfies Record<string, number>;

// dataEntries2.entry3;
