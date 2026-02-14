export function resolvePromise(promise, promiseState) {
    if (!promise) {
        promiseState.promise = null;
        promiseState.data = null;
        promiseState.error = null;
        return;
    }

    promiseState.promise = promise;
    promiseState.data = null;
    promiseState.error = null;

    promise
        .then(dataACB)
        .catch(errorACB);

    function dataACB(data) {
        if (promiseState.promise !== promise) return;
        promiseState.data = data;
    }

    function errorACB(error) {
        if (promiseState.promise !== promise) return;
        promiseState.error = error;
    }
}