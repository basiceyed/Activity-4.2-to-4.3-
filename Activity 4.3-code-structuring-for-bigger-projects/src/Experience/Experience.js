import * as THREE from 'three'
import Sizes from './Utility/sizes.js'
import Time from './Utility/Time.js'
import Camera from './camera.js'
import Renderer from './Renderer.js'
import World from './world/world.js'
import Resources from './Utility/Resource.js'
import Debug from './Utility/Debug.js'
import sources from './sources.js'

let instance = null

export default class Experience {
    constructor(canvas) {
        // Singleton
        if (instance) {
            return instance
        }
        instance = this

        // Global access
        window.experience = this

        // Options
        this.canvas = canvas

        // Setup
        this.debug = new Debug()
        this.sizes = new Sizes()
        this.time = new Time()
        this.scene = new THREE.Scene()
        this.resources = new Resources(sources)
        this.camera = new Camera()
        this.renderer = new Renderer()
        this.world = new World(this)

        // Sizes resize event
        this.sizes.on('resize', () => {
            this.resize()
        })

        // Time tick event
        this.time.on('tick', () => {
            this.update()
        })

        // Log initialization
        console.log('Experience initialized', {
            canvas: !!this.canvas,
            resources: this.resources ? 'ok' : 'missing'
        })

        // Add a small ambient light so models are visible
        try {
            const ambient = new THREE.AmbientLight(0xffffff, 0.6)
            this.scene.add(ambient)
        } catch (err) {
            console.warn('Failed to add ambient light', err)
        }
    }

    resize() {
        this.camera.resize()
        this.renderer.resize()
    }

    update() {
        this.camera.update()
        this.world.update()
        this.renderer.update()
    }

    destroy() {
        this.sizes.off('resize')
        this.time.off('tick')

        // Traverse the whole scene
        this.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                child.geometry.dispose()

                for (const key in child.material) {
                    const value = child.material[key]
                    if (value && typeof value.dispose === 'function') {
                        value.dispose()
                    }
                }
            }
        })

        this.camera.controls.dispose()
        this.renderer.instance.dispose()

        if (this.debug.active)
            this.debug.ui.destroy()
    }
}