function add(a: number, b: number) {
    return a + b;
}

type AddFn = typeof add;
type ReturnValueType<T> = T extends (...args: any[]) => infer ReturnType ? ReturnType : never;

type AddFnReturnValueType = ReturnValueType<AddFn>;
// type AddFnReturnValueType = ReturnType<AddFn>; // ReturnType is a built-in Typescript helper