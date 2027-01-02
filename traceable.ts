
export type Traceable<T extends object> = {
    add: <K extends string, E>(key: K, findClue: (data: T) => E | Promise<E>) =>
        Traceable<T & Record<K, E>>;

    guard: (filter: (data: T) => boolean, orError: (data: T) => Error) =>
        Traceable<T>;

    merge: <E extends object>(mapper: (data: T) => E) =>
        Traceable<E>;

    trace: () => Promise<T>;
}

export const Traceable = <T extends object>(getData: Promise<T>): Traceable<T> => ({
    add: <K extends string, E>(key: K, findClue: (data: T) => E | Promise<E>): Traceable<T & Record<K, E>> =>
        Traceable(getData.then(data => Promise.resolve(findClue(data))
            .then(y => ({ ...data, [key]: y }) as T & Record<K, E>))),

    guard: (filter: (data: T) => boolean, orError: (data: T) => Error) =>
        Traceable(getData.then(data => filter(data) ? getData : Promise.reject(orError(data)))),

    merge: <E extends object>(mapper: (data: T) => E) =>
        Traceable(getData.then(data => mapper(data))),

    trace: () => getData,
});

export default Traceable;