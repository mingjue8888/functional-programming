import Rx from "rxjs";

const Observable = <T>(asyncSubscribe: (subscriber: Rx.Subscriber<T>) => Promise<void>) =>
    new Rx.Observable((subscriber: Rx.Subscriber<T>) => {
        asyncSubscribe(subscriber).catch(err => subscriber.error(err));
    });

export default Observable;