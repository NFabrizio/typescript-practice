type Operations = {
    add: (a: number, b: number) => number;
    subtract: (a: number, b: number) => number;
};

let mathOperations: Operations = {
    add(a: number, b: number) {
        return a + b;
    },
    subtract(a: number, b: number) {
        return a - b;
    }
}

// type Results = {
//     add: number,
//     subtract: number
// };

// let mathResults: Results = {
//     add: mathOperations.add(1, 2),
//     subtract: mathOperations.subtract(5, 2)
// };

type Results<T> = {
    [Key in keyof T]: number; // Typescript will use the keys in object T to dynamically create the keys in the Results type definition
};

type OptionalResults<T> = {
    [Key in keyof T]?: number; // Typescript will use the keys in object T to dynamically create the keys in the Results type definition
};

let mathResults: Results<Operations> = {
    add: mathOperations.add(1, 2),
    subtract: mathOperations.subtract(5, 2)
};

type OptionalOperations = {
    add?: (a: number, b: number) => number;
    subtract?: (a: number, b: number) => number;
};

type RequiredlResults<T> = {
    [Key in keyof T]-?: number; // The -? symbol means the optional attributes are now required
};

// let mathResults2: RequiredlResults<OptionalOperations> = {
//     // add: mathOperations.add(1, 2), // Omitting an attribute now causes Typescript to throw an error
//     subtract: mathOperations.subtract(5, 2)
// };

type ReadonlylResults<T> = {
    readonly [Key in keyof T]: number;
};

let mathResultsReadonly: ReadonlylResults<Operations> = {
    add: mathOperations.add(1, 2),
    subtract: mathOperations.subtract(5, 2)
};

// mathResultsReadonly.add = 10; // Typescript displays an error since the add attribute is readonly

type ReadonlyOperations = {
    readonly add: (a: number, b: number) => number;
    readonly subtract: (a: number, b: number) => number;
};

type ReadablelResults<T> = {
    -readonly [Key in keyof T]: number; 
};

let mathResultsEditable: ReadablelResults<ReadonlyOperations> = {
    add: mathOperations.add(1, 2),
    subtract: mathOperations.subtract(5, 2)
};

mathResultsEditable.add = 10;