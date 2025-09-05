function logger<T extends new (...args: any[]) => any>(target: T, ctx: ClassDecoratorContext) {
    console.log('logger decorator');
    console.log(target);
    console.log(ctx);

    return class extends target {
        constructor(...args: any[]) {
            super(...args);
            console.log('class constructor');
            console.log(this);
        }
    }
}

function autobind(target: (...args: any[]) => any, ctx: ClassMemberDecoratorContext) {
    ctx.addInitializer(function(this: any) {
        this[ctx.name] = this[ctx.name].bind(this);
    });

    return function(this: any) {
        console.log('Executing original function.');
        target.apply(this);
    }
}

function fieldLogger(target: undefined, ctx: ClassFieldDecoratorContext) {
    console.log('fieldLogger');
    console.log(target);
    console.log(ctx);

    return (initialValue: any) => {
        console.log(initialValue);
        return '';
    }
}

function replacer<T>(initValue: T) {
    return function replacerDecorator(target: undefined, ctx: ClassFieldDecoratorContext) {
        console.log('replacer');
        console.log(target);
        console.log(ctx);

        return (initialValue: any) => {
            console.log(initialValue);
            return initValue;
        }
    }
}

@logger
class Person {
    @replacer('')
    personName = 'Bob';

    @autobind
    greet() {
        console.log(`Hi, I am ${this.personName}`);
    }
}

const bob = new Person();
const julie = new Person();
bob.greet();
console.log(bob);
console.log(julie);

const greet = bob.greet;
greet(); // the this keyword is undefined in this case so calling this method does not yield the expected results