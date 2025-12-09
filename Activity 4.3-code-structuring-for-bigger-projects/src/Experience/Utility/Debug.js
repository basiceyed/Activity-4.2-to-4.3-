import * as dat from 'lil-gui'

export default class Debug {
    constructor() {
        // Enable debug GUI automatically during development
        // `import.meta.env.DEV` is true when running Vite dev server
        this.active = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) || window.location.hash === '#debug'

        if (this.active) {
            this.ui = new dat.GUI()
        }
    }
}