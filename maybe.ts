import * as util from "node:util";

export type Nothing = {
    map: <T, E>(_f: (x: T) => E) =>
        Nothing;

    flatMap: <T, E>(_f: (x: Maybe<T>) => E) =>
        Nothing;

    getOrElse: <E>(y: E) =>
        E;
}

const Nothing = () => ({
    map: <T, E>(_f: (x: T) => E) =>
        Nothing(),

    flatMap: <T, E>(_f: (x: Maybe<T>) => E) =>
        Nothing(),

    getOrElse: <E>(y: E) =>
        y,

    [util.inspect.custom]: () =>
        `Nothing`,
});

export type Just<T> = {
    map: <E>(f: (x: T) => E) =>
        Maybe<T>;

    flatMap: <E>(f: (x: Maybe<T>) => E) =>
        Maybe<T>;

    getOrElse: <E>(y: E) =>
        T;
}

const Just = <T>(x: T) => ({
    map: <E>(f: (x: T) => E) =>
        FromNullable(f(x)),

    flatMap: <E>(f: (x: T) => Maybe<E>) =>
        f(x),

    getOrElse: <E>(_y: E) =>
        x,

    [util.inspect.custom]: () =>
        `Just(${util.inspect(x)})`,
});

export type Maybe<T> =
    | Nothing
    | Just<T>;

const FromNullable = <T>(x: T) =>
    (x === null || x === undefined) ? Nothing() : Just(x);

export default FromNullable;