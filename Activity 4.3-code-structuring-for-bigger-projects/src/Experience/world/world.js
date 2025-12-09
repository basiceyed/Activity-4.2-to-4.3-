import * as EnvironmentModule from './Environment.js'
import * as FloorModule from './Floor.js'
import * as FoxModule from './Fox.js'

const Environment = EnvironmentModule.default || EnvironmentModule.Environment || EnvironmentModule
const Floor = FloorModule.default || FloorModule.Floor || FloorModule
const Fox = FoxModule.default || FoxModule.Fox || FoxModule

export default class World {
    constructor(experience) {
        this.experience = experience
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // Wait for resources
        this.resources.on('ready', () => {
            // Setup
            console.log('Resources ready — creating world components', {
                EnvironmentModule: Object.keys(EnvironmentModule),
                FloorModule: Object.keys(FloorModule),
                FoxModule: Object.keys(FoxModule)
            })

            this.floor = new Floor(this.experience)
            this.fox = new Fox(this.experience)
            this.environment = new Environment(this.experience)
        })
    }

    update() {
        if (this.fox)
            this.fox.update()
    }
}