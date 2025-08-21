import { EventEmitter } from "events";

export class SimplePubSub {
  private ee = new EventEmitter();

  publish(trigger: string, payload: any) {
    this.ee.emit(trigger, payload);
  }

  asyncIterator<T = any>(trigger: string) {
    const ee = this.ee;
    const pullQueue: ((result: IteratorResult<T>) => void)[] = [];
    const pushQueue: T[] = [];
    let listening = true;

    const handler = (event: T) => {
      if (pullQueue.length) {
        const resolve = pullQueue.shift()!;
        resolve({ value: event, done: false });
      } else {
        pushQueue.push(event);
      }
    };

    ee.on(trigger, handler);

    return {
      next(): Promise<IteratorResult<T>> {
        if (!listening) return Promise.resolve({ value: undefined as any, done: true });
        if (pushQueue.length) {
          const value = pushQueue.shift()!;
          return Promise.resolve({ value, done: false });
        }
        return new Promise<IteratorResult<T>>(resolve => pullQueue.push(resolve));
      },
      return(): Promise<IteratorResult<T>> {
        listening = false;
        ee.removeListener(trigger, handler);
        return Promise.resolve({ value: undefined as any, done: true });
      },
      throw(error: any) {
        listening = false;
        ee.removeListener(trigger, handler);
        return Promise.reject(error);
      },
      [Symbol.asyncIterator]() { return this; }
    } as AsyncIterableIterator<T>;
  }
}

export const pubsub = new SimplePubSub();
export const RECOGNITION_RECEIVED = "RECOGNITION_RECEIVED";
