import Traceable from "./traceable";

export function Clue<T extends object>(data: T): Traceable<T>;
export function Clue<K extends string, T extends object>(key: K, findClue: () => T | Promise<T>): Traceable<Record<K, T>>;
export function Clue<K extends string, T extends object>(x: K | T, findClue?: () => T | Promise<T>): Traceable<T | Record<K, T>> {
    return typeof x === "string"
        ? Traceable(Promise.resolve(() => findClue!()).then(y => ({ [x]: y }) as Record<K, T>))
        : Traceable(Promise.resolve(x));
}

export default Clue;