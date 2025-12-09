export default class EventEmitter {
    constructor() {
        this.listeners = {}
    }

    on(event, callback) {
        if (!this.listeners[event]) this.listeners[event] = []
        this.listeners[event].push(callback)
    }

    off(event, callback) {
        if (!this.listeners[event]) return
        if (!callback) {
            // remove all listeners for event
            delete this.listeners[event]
            return
        }
        this.listeners[event] = this.listeners[event].filter(fn => fn !== callback)
    }

    trigger(event, ...args) {
        if (!this.listeners[event]) return
        for (const fn of this.listeners[event]) {
            try {
                fn(...args)
            } catch (err) {
                // swallow listener errors but log them
                // so one bad listener doesn't break others
                // and to aid debugging
                // eslint-disable-next-line no-console
                console.error(`Error in listener for event '${event}':`, err)
            }
        }
    }
}