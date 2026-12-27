import Rx from "rxjs";

const Observable = <T>(subscribe: (subscriber: Rx.Subscriber<T>) => Rx.TeardownLogic) =>
    new Rx.Observable(subscribe);

export default Observable;