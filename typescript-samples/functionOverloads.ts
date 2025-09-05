function getLength(val: any[]): number;
function getLength(val: string): string;
function getLength(val: string | any[]) {
    if (typeof val === 'string') {
        const numberOfWords = val.split(' ').length;
        return `${numberOfWords} words`;
    }

    return val.length;
}

const numOfWords = getLength('does this work?');
numOfWords.length; // Typescript doesn't know this is allowed based on the input params above but from the function overload return type definition
const numItems = getLength(['sports', 'cookies']);