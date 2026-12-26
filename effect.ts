
const effect = <T>(f: (x: T) => any | void) =>
    (x: T): T =>
        (f(x), x);

export default effect;