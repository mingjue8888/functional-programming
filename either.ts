import util from "node:util";

export type Left<E extends Error> = {
    map: <X, Y>(_f: (x: X) => Y) =>
        Left<E>;

    flatMap: <X, Y>(_f: (x: X) => Either<E, Y>) =>
        Left<E>;

    getOrHandle: <X>(f: (e: E) => X) =>
        X;
}

const Left = <E extends Error>(e: E) => ({
    map: <X, Y>(_f: (x: X) => Y) =>
        Left(e),

    flatMap: <X, Y>(_f: (x: X) => Either<E, Y>) =>
        Left(e),

    getOrHandle: <X>(f: (e: E) => X) =>
        f(e),

    [util.inspect.custom]: () =>
        `Left(${util.inspect(e)})`,
});

export type Right<X> = {
    map: <E extends Error, Y>(f: (x: X) => Y) =>
        Either<E, X>;

    flatMap: <E extends Error, Y>(f: (x: X) => Either<E, Y>) =>
        Either<E, X>;

    getOrHandle: <E extends Error>(f: (e: E) => X) =>
        X;
}

const Right = <X>(x: X) => ({
    map: <E extends Error, Y>(f: (x: X) => Y) =>
        TryCatch<Y>(() => f(x)),

    flatMap: <E extends Error, Y>(f: (x: X) => Either<E, Y>) =>
        f(x),

    getOrHandle: <E extends Error>(_f: (e: E) => X) =>
        x,

    [util.inspect.custom]: () =>
        `Right(${util.inspect(x)})`,
});

export type Either<E extends Error, X> =
    | Left<E>
    | Right<X>;

const TryCatch = <X>(f: () => X) => {
    try {
        return Right(f());
    } catch (e) {
        return Left(e as Error);
    }
};

export default TryCatch;