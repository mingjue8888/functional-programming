import util from "node:util";

export type Either<E extends Error, X> = {
    map: <Y>(f: (x: X) => Y) =>
        Either<E, Y>;

    flatMap: <Y>(f: (x: X) => Either<E, Y>) =>
        Either<E, Y>;

    getOrHandle: (f: (e: E) => X) =>
        X;

    [util.inspect.custom]: () =>
        string;
}

const Left = <E extends Error, X>(e: E): Either<E, X> => ({
    map: <Y>(_f: (x: X) => Y) =>
        Left(e) as Either<E, Y>,

    flatMap: <Y>(_f: (x: X) => Either<E, Y>) =>
        Left(e) as Either<E, Y>,

    getOrHandle: (f: (e: E) => X) =>
        f(e),

    [util.inspect.custom]: () =>
        `Left(${util.inspect(e)})`,
});

const Right = <E extends Error, X>(x: X): Either<E, X> => ({
    map: <Y>(f: (x: X) => Y) =>
        tryCatch<E, Y>(() => f(x)),

    flatMap: <Y>(f: (x: X) => Either<E, Y>) =>
        f(x),

    getOrHandle: (f: (e: E) => X) =>
        x,

    [util.inspect.custom]: () =>
        `Right(${util.inspect(x)})`,
});

const tryCatch = <E extends Error, X>(f: () => X): Either<E, X> => {
    try {
        return Right(f());
    } catch (e) {
        return Left(e as Error) as Either<E, X>;
    }
};

export default tryCatch;