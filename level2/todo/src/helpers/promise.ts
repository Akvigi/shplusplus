type PromiseStore = {
  current: Promise<unknown>;
  enqueuePromise: <T>(cb: () => Promise<T>) => Promise<T>;
};
export const createPromiseHandling: () => PromiseStore = () => {
  const promiseStore: PromiseStore = {
    current: Promise.resolve(),
    enqueuePromise: (cb) => {
      const res = promiseStore.current.then(cb);
      promiseStore.current = res.catch(() => {});
      return res;
    },
  };
  return promiseStore;
};
