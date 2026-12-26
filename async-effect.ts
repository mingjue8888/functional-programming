
const asyncEffect = <T>(f: (x: T) => any | void | Promise<any | void>) =>
    (x: T): Promise<T> =>
        Promise.resolve(f(x)).then(() => x);

export default asyncEffect;
