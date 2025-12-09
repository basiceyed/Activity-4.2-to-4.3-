import * as THREE from 'three'

export default class Floor {
    constructor(experience) {
        this.experience = experience
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.debug = this.experience.debug

        // Material
        this.resource = this.resources.items.grassColorTexture
        this.normalResource = this.resources.items.grassNormalTexture

        this.setFloor()
    }

    setFloor() {
        const geometry = new THREE.CircleGeometry(5, 64)

        const material = new THREE.MeshStandardMaterial({
            map: this.resource,
            normalMap: this.normalResource
        })

        this.floor = new THREE.Mesh(geometry, material)
        this.floor.rotation.x = - Math.PI * 0.5
        this.floor.receiveShadow = true

        this.scene.add(this.floor)
        console.log('Floor added to scene')
    }
}
