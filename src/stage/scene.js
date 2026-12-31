import {
    AmbientLight, BoxGeometry, BufferAttribute, Color, DirectionalLight, HemisphereLight, InstancedBufferAttribute, InstancedBufferGeometry,
    Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshStandardMaterial, PCFSoftShadowMap, PerspectiveCamera, Plane, PlaneGeometry, RGBADepthPacking,
    Raycaster, Scene, ShadowMaterial, SRGBColorSpace, TextureLoader, Vector2, Vector3, Vector4, WebGLRenderer, Group,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { arch, house, logo, shirt, solar } from './shapes'
import { sets, word } from './more-shapes'

const COUNT = 2304 // 64 x 36 on a wide screen, 36 x 64 on a phone
const VIEW = 10 // height of the visible world
const clamp = (n, low = 0, high = 1) => Math.min(high, Math.max(low, n))
const ease = (n) => n * n * (3 - 2 * n)
const mix = (a, b, t) => a + (b - a) * t

const vertexHead = /* glsl */ `
attribute vec3 aPos; attribute vec4 aSize; attribute vec4 aColor;
attribute vec3 bPos; attribute vec4 bSize; attribute vec4 bColor;
attribute vec4 aRandom; attribute vec2 aCell;
uniform float uT, uTime, uPush, uBurst; uniform vec2 uWall, uWave, uBob, uCell; uniform vec3 uPointer;
varying vec4 vBlock; varying vec3 vScreen;
mat3 spin(vec3 a, float r) {
    float s = sin(r), c = cos(r), o = 1. - c;
    return mat3(o*a.x*a.x+c, o*a.x*a.y+a.z*s, o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s, o*a.y*a.y+c, o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s, o*a.y*a.z-a.x*s, o*a.z*a.z+c);
}
mat3 kTurn; vec3 kPos; vec3 kSize;
void placeBlock() {
    // Blocks leave one after another, along the slanted stroke of the K.
    float order = (aCell.x + aCell.y) * .5 + aRandom.w * .12;
    float t = clamp(uT * 2.12 - order, 0., 1.);
    t = t * t * (3. - 2. * t);
    float fly = sin(t * 3.14159);
    kPos = mix(aPos, bPos, t);
    kSize = mix(aSize.xyz, bSize.xyz, t);
    float wall = mix(uWall.x, uWall.y, t);
    float wave = mix(uWave.x, uWave.y, t);
    kPos.z += sin(kPos.x * 1.5 + uTime * 1.7) * .13 * wave + sin(kPos.y * 1.9 - uTime * 1.2) * .07 * wave;
    // Live prices: each column moves up and down on its own.
    float column = floor(kPos.x / .62 + .5);
    kPos.y += sin(uTime * 1.1 + column * 2.3) * .22 * mix(uBob.x, uBob.y, t) * step(-2.6, kPos.y) * step(-.4, kPos.z) * step(kPos.z, .4);
    vec3 dir = normalize(aRandom.xyz - .5);
    kPos += fly * (dir * vec3(1.1, 1.3, 1.6) + vec3(0., .35, 1.5));
    vec2 away = kPos.xy - uPointer.xy;
    float push = exp(-dot(away, away) * 1.7) * uPush * (1. - wall);
    kPos.xy += normalize(away + .001) * push * .55;
    kPos.z += push * (.5 + aRandom.x * 1.1);
    // A click or tap knocks the blocks apart. They fly back on their own.
    float burst = exp(-dot(away, away) * .22) * uBurst * (1. - wall);
    kPos += (dir * 1.7 + vec3(normalize(away + .001) * 1.1, 1.6 * aRandom.x)) * burst;
    kTurn = spin(dir, t * 6.28318 + push * (1. + aRandom.y * 1.6) + burst * 5.) * spin(vec3(1., 0., 0.), mix(aSize.w, bSize.w, t));
    kSize *= 1. - fly * .22;
    vBlock = mix(aColor, bColor, t);
    vScreen = vec3((aCell + (position.xy + .5) * uCell), wall);
}
`

function patch(material, uniforms) {
    material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms)
        shader.vertexShader = shader.vertexShader
            .replace('#include <common>', `#include <common>\n${vertexHead}`)
            .replace('void main() {', 'void main() {\nplaceBlock();')
            .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = kTurn * objectNormal;')
            .replace('#include <begin_vertex>', 'vec3 transformed = kTurn * (position * kSize) + kPos;')
        shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', '#include <common>\nvarying vec4 vBlock; varying vec3 vScreen; uniform sampler2D uMap; uniform vec4 uCrop;')
            .replace('#include <color_fragment>', 'diffuseColor.rgb = vBlock.rgb;')
            .replace('#include <opaque_fragment>', `
                outgoingLight = mix(outgoingLight, vBlock.rgb * 1.08, vBlock.a);
                vec3 shot = texture2D(uMap, uCrop.xy + clamp(vScreen.xy, 0., 1.) * uCrop.zw).rgb;
                outgoingLight = mix(outgoingLight, shot, smoothstep(.45, .95, vScreen.z));
                #include <opaque_fragment>`)
    }
    return material
}

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.onload = () => resolve(image)
        image.onerror = reject
        image.src = src
    })
}

// set: which group of shapes to show. The hero uses the clients' work; other sections name one from more-shapes.js.
export async function createStage(canvas, { set, center = false, logoSrc, screens = [], onReady }) {
    const small = matchMedia('(max-width: 899px)').matches
    const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.outputColorSpace = SRGBColorSpace
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFSoftShadowMap
    let ratio = Math.min(devicePixelRatio, small ? 1.75 : 2)

    const scene = new Scene()
    const camera = new PerspectiveCamera(30, 1, 1, 60)
    camera.position.z = VIEW / 2 / Math.tan((15 * Math.PI) / 180)
    const group = new Group()
    scene.add(group, new HemisphereLight('#ffffff', '#cbb9a6', 1.9), new AmbientLight('#ffffff', 0.5))
    const sun = new DirectionalLight('#fff3df', 2.9)
    sun.position.set(-5, 8, 9)
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(small ? 1024 : 2048)
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 })
    sun.shadow.bias = -0.0006
    sun.shadow.normalBias = 0.03
    scene.add(sun, sun.target)

    const source = small ? new BoxGeometry(1, 1, 1) : new RoundedBoxGeometry(1, 1, 1, 1, 0.07)
    const geometry = new InstancedBufferGeometry()
    geometry.setAttribute('position', source.getAttribute('position'))
    geometry.setAttribute('normal', source.getAttribute('normal'))
    if (source.index) geometry.setIndex(source.index)
    geometry.instanceCount = COUNT
    const attribute = (name, size) => {
        const made = new InstancedBufferAttribute(new Float32Array(COUNT * size), size)
        geometry.setAttribute(name, made)
        return made
    }
    const from = [attribute('aPos', 3), attribute('aSize', 4), attribute('aColor', 4)]
    const to = [attribute('bPos', 3), attribute('bSize', 4), attribute('bColor', 4)]
    const cell = attribute('aCell', 2)
    const randoms = attribute('aRandom', 4)
    for (let i = 0; i < randoms.array.length; i++) randoms.array[i] = Math.random()

    const uniforms = {
        uT: { value: 0 }, uTime: { value: 0 }, uPush: { value: 0 }, uBurst: { value: 0 }, uBob: { value: new Vector2() }, uWall: { value: new Vector2() }, uWave: { value: new Vector2() },
        uCell: { value: new Vector2() }, uPointer: { value: new Vector3() }, uMap: { value: null }, uCrop: { value: new Vector4(0, 0, 1, 1) },
    }
    const blocks = new Mesh(geometry, patch(new MeshStandardMaterial({ roughness: 0.62, metalness: 0.02 }), uniforms))
    blocks.customDepthMaterial = patch(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }), uniforms)
    blocks.castShadow = true
    blocks.receiveShadow = true
    blocks.frustumCulled = false
    group.add(blocks)

    // Once the blocks have landed, a clean copy of the screenshot covers the joints.
    const screen = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ transparent: true, toneMapped: false }))
    group.add(screen)
    const ground = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.2 }))
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -2.78
    ground.receiveShadow = true
    group.add(ground)

    const loader = new TextureLoader()
    const load = (src) => loader.loadAsync(src).then((texture) => {
        texture.colorSpace = SRGBColorSpace
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
        return texture
    })
    const portrait = () => canvas.clientWidth < 700
    const builtPortrait = portrait()
    const textures = []
    const [mark] = set ? [await document.fonts.ready] : await Promise.all([
        loadImage(logoSrc),
        load(builtPortrait ? screens[0].phone : screens[0].desktop).then((texture) => { textures[0] = texture }),
    ])
    screens.slice(1).forEach((item, i) => load(builtPortrait ? item.phone : item.desktop).then((texture) => { textures[i + 1] = texture }).catch(() => {}))

    const cols = builtPortrait ? 36 : 64
    const rows = COUNT / cols
    uniforms.uCell.value.set(1 / cols, 1 / rows)
    for (let i = 0; i < COUNT; i++) cell.setXY(i, Math.floor(i / rows) / cols, (i % rows) / rows)

    // Turn a shape into buffers, keeping each block near the column it will fly to.
    const colour = new Color()
    function pack(list) {
        const slots = list.slice(0, COUNT)
        const filler = [...slots]
        for (let i = 0; filler.length < COUNT; i++) filler.push({ ...slots[(i * 7) % slots.length], s: [0, 0, 0] })
        filler.sort((a, b) => a.p[0] - b.p[0])
        const data = [new Float32Array(COUNT * 3), new Float32Array(COUNT * 4), new Float32Array(COUNT * 4)]
        for (let column = 0; column < cols; column++) {
            filler.slice(column * rows, (column + 1) * rows).sort((a, b) => a.p[1] - b.p[1]).forEach((slot, row) => {
                const i = column * rows + row
                colour.set(slot.c)
                data[0].set(slot.p, i * 3)
                data[1].set([...slot.s, slot.r], i * 4)
                data[2].set([colour.r, colour.g, colour.b, slot.e], i * 4)
            })
        }
        return data
    }

    const size = { w: 16, wall: [9, 5], scale: 1, x: 0, y: 0 }
    function packWall() {
        const [w, h] = size.wall
        const data = [new Float32Array(COUNT * 3), new Float32Array(COUNT * 4), new Float32Array(COUNT * 4)]
        for (let i = 0; i < COUNT; i++) {
            data[0].set([((cell.getX(i) + 0.5 / cols) - 0.5) * w, ((cell.getY(i) + 0.5 / rows) - 0.5) * h, 0], i * 3)
            data[1].set([w / cols, h / rows, 0.16, 0], i * 4)
            data[2].set([1, 1, 1, 0], i * 4)
        }
        return data
    }

    const check = (list) => {
        if (import.meta.env.DEV && list.length > COUNT) console.warn('Shape has too many blocks', set, list.length)
        return pack(list)
    }
    let wallData
    const frames = set
        ? sets[set]().map(({ list, ...view }) => ({ data: check(list), ...view }))
        : [{ data: check(logo(mark)), yaw: -0.42, pitch: 0.12 }]
    if (!set) [house(), arch(), shirt(), solar()].map(check).forEach((data, i) => frames.push(
        { data, yaw: [-0.55, -0.42, -0.38, -0.42][i], pitch: [0.3, 0.17, 0.05, 0.3][i], wave: i === 2 ? 1 : 0, ground: i === 2 ? 0 : 1 },
        { wall: true, project: i, yaw: 0, pitch: 0 },
    ))

    let segment = -1
    function show(index) {
        segment = index
        const [a, b] = [frames[index], frames[index + 1]]
        ;[[from, a], [to, b]].forEach(([target, frame]) => (frame.wall ? wallData : frame.data).forEach((data, i) => {
            target[i].array.set(data)
            target[i].needsUpdate = true
        }))
        uniforms.uWall.value.set(a.wall ? 1 : 0, b.wall ? 1 : 0)
        uniforms.uWave.value.set(a.wave || 0, b.wave || 0)
        uniforms.uBob.value.set(a.bob || 0, b.bob || 0)
    }
    function setScreen(project) {
        const texture = textures[project] || textures[0]
        if (!texture || uniforms.uMap.value === texture) return
        const shape = size.wall[0] / size.wall[1]
        const picture = texture.image.width / texture.image.height
        const crop = picture < shape ? [0, 1 - picture / shape, 1, picture / shape] : [(1 - shape / picture) / 2, 0, shape / picture, 1]
        uniforms.uMap.value = texture
        uniforms.uCrop.value.set(...crop)
        screen.material.map = texture
        screen.material.needsUpdate = true
        const uv = new Float32Array([crop[0], crop[1] + crop[3], crop[0] + crop[2], crop[1] + crop[3], crop[0], crop[1], crop[0] + crop[2], crop[1]])
        screen.geometry.setAttribute('uv', new BufferAttribute(uv, 2))
    }

    let next = null
    let written = ''
    let writtenFor = 0
    // Returns false when the text has nothing to draw.
    function build(text) {
        const list = word(text, COUNT - 40, [size.w * (builtPortrait ? 0.86 : 0.74), builtPortrait ? 3.3 : 4.4])
        if (!list) return false
        next = list
        written = text
        writtenFor = size.w
        return true
    }
    function resize() {
        const { clientWidth: w, clientHeight: h } = canvas
        if (!w || !h) return
        renderer.setPixelRatio(ratio)
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        size.w = VIEW * camera.aspect
        if (center) {
            size.wall = [1, 1]
            size.scale = 1
            size.x = 0
            size.y = builtPortrait ? 0.8 : 0.35
            if (written && size.w !== writtenFor) build(written)
        } else if (builtPortrait) {
            const height = Math.min(4.7, (size.w * 0.8 * 16) / 9)
            size.wall = [(height * 9) / 16, height]
            size.scale = Math.min(0.66, size.w / 8)
            size.x = 0
            size.y = -1.8
        } else if (w < 900) {
            const width = size.w * 0.88
            size.wall = [width, (width * 9) / 16]
            size.scale = Math.min(0.85, size.w / 8)
            size.x = 0
            size.y = -1.5
        } else {
            const width = Math.min(size.w * 0.56, 13)
            size.wall = [width, (width * 9) / 16]
            size.scale = Math.min(1.12, (size.w * 0.52) / 7.9)
            size.x = size.w * 0.205
            size.y = 0
        }
        wallData = packWall()
        screen.scale.set(...size.wall, 1)
        screen.position.z = 0.085
        uniforms.uMap.value = null
        show(Math.max(0, segment))
    }
    resize()
    renderer.setSize(1, 1, false) // full size only once it is on screen
    const observer = new ResizeObserver(() => running && resize())
    observer.observe(canvas)

    const pointer = new Vector2(0, 0)
    const look = new Vector2(0, 0)
    let near = 0
    let burst = 0
    const ray = new Raycaster()
    const plane = new Plane(new Vector3(0, 0, 1), 0)
    const hit = new Vector3()
    const onMove = (event) => {
        const box = canvas.getBoundingClientRect()
        pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2)
        near = 1
    }
    const onLeave = () => { near = 0 }
    const area = canvas.parentElement
    area.addEventListener('pointermove', onMove)
    const onPress = (event) => {
        onMove(event)
        if (!event.target.closest('a, button, input, label')) burst = 1
    }
    area.addEventListener('pointerdown', onPress)
    area.addEventListener('pointerleave', onLeave)
    area.addEventListener('pointercancel', onLeave)

    let target = 0
    let position = 0
    let opening = 0
    let last = performance.now()
    let slow = 0
    let frame = 0
    let running = false
    // Only for scenes that build something new on request, such as a typed name.
    let building = 1
    function render(now) {
        if (!running) return
        frame = requestAnimationFrame(render)
        const delta = Math.min(0.05, (now - last) / 1000)
        // Older phones and laptops: draw fewer pixels instead of dropping frames.
        slow = now - last > 30 ? slow + 1 : Math.max(0, slow - 1)
        if (slow > 45 && ratio > 1) {
            ratio = Math.max(1, ratio - 0.35)
            slow = 0
            resize()
        }
        last = now
        const follow = 1 - Math.exp(-delta * 7)
        position = Math.abs(target - position) > 1.6 ? target - Math.sign(target - position) * 1.6 : position + (target - position) * follow
        opening = Math.min(1, opening + delta / 1.6)
        if (set === 'name') {
            building = Math.min(1, building + delta / 1.15)
            if (building === 1 && next) {
                frames[0] = frames[1]
                frames[1] = { data: pack(next), yaw: -0.2, pitch: 0.06 }
                next = null
                building = 0
                show(0)
            }
        }
        const index = set === 'name' ? 0 : Math.min(frames.length - 2, Math.floor(position))
        const t = set === 'name' ? building : clamp((position - index - 0.2) / 0.66)
        if (index !== segment) show(index)
        const [a, b] = [frames[index], frames[index + 1]]
        const project = b.wall ? b.project : a.wall ? a.project : 0
        setScreen(project)

        look.lerp(pointer, follow * 0.6)
        uniforms.uT.value = t
        uniforms.uTime.value += delta
        uniforms.uPush.value = mix(uniforms.uPush.value, near, follow)
        burst *= Math.exp(-delta * 2.6)
        uniforms.uBurst.value = mix(uniforms.uBurst.value, burst, 1 - Math.exp(-delta * 16))
        const turn = ease(t)
        const wall = mix(a.wall ? 1 : 0, b.wall ? 1 : 0, turn)
        const intro = 1 - (1 - opening) ** 4
        const sway = Math.sin(uniforms.uTime.value * 0.45) * 0.09 * (1 - wall)
        group.rotation.y = mix(a.yaw, b.yaw, turn) + sway + look.x * mix(0.28, 0.1, wall) + (1 - intro) * 2.6
        group.rotation.x = mix(a.pitch, b.pitch, turn) - look.y * mix(0.12, 0.07, wall)
        group.scale.setScalar(mix(size.scale, 1, wall) * mix(0.4, 1, intro))
        group.position.set(size.x, size.y, 0)
        ground.material.opacity = 0.2 * mix(a.ground || 0, b.ground || 0, turn)
        const landed = a.wall ? 1 - clamp(t / 0.03) : b.wall ? clamp((t - 0.985) / 0.015) : 0
        screen.material.opacity = landed
        screen.visible = landed > 0

        group.updateMatrixWorld()
        plane.setFromNormalAndCoplanarPoint(new Vector3(0, 0, 1), group.position)
        ray.setFromCamera(pointer, camera)
        if (ray.ray.intersectPlane(plane, hit)) uniforms.uPointer.value.copy(group.worldToLocal(hit))
        sun.target.position.copy(group.position)
        sun.position.set(size.x - 5 + look.x * 3, size.y + 8, 9)
        renderer.render(scene, camera)
    }
    const setRunning = (value) => {
        if (value === running) return
        running = value
        last = performance.now()
        if (value) {
            resize()
            frame = requestAnimationFrame(render)
        } else {
            cancelAnimationFrame(frame)
            renderer.setSize(1, 1, false) // give the memory back while off screen
        }
    }
    const lost = (event) => {
        event.preventDefault()
        setRunning(false)
        canvas.style.opacity = 0
    }
    canvas.addEventListener('webglcontextlost', lost)
    onReady?.()

    return {
        setProgress(value) { target = clamp(value) * (frames.length - 1.001) },
        setRunning,
        build,
        destroy() {
            setRunning(false)
            observer.disconnect()
            area.removeEventListener('pointermove', onMove)
            area.removeEventListener('pointerdown', onPress)
            area.removeEventListener('pointerleave', onLeave)
            area.removeEventListener('pointercancel', onLeave)
            canvas.removeEventListener('webglcontextlost', lost)
            textures.forEach((texture) => texture?.dispose())
            source.dispose()
            geometry.dispose()
            renderer.dispose()
        },
    }
}
