import {
  AdditiveBlending, CanvasTexture, Color, DirectionalLight, ExtrudeGeometry, Group, InstancedMesh, MathUtils, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PerspectiveCamera, PlaneGeometry, PMREMGenerator, PointLight, Scene, ShaderMaterial, Shape,
  SRGBColorSpace, TextureLoader, Vector2, WebGLRenderer, type Texture,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export interface TileSpec {
  background: string
  /** A 24x24 icon path, or an image to draw instead. */
  path?: string
  color?: string
  image?: string
}

export interface DeviceSceneOptions {
  laptopScreens: string[]
  phoneScreens: string[]
  tiles: TileSpec[]
  reducedMotion: boolean
  onReady: () => void
}

const LID_OPEN = MathUtils.degToRad(-14)
const LID_CLOSED = MathUtils.degToRad(89)
const SCREEN_SECONDS = 3.4

const screenVertex = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`
// The next screen wipes in from the right behind a thin bright edge, like a cut on a timeline.
const screenFragment = `
  uniform sampler2D from; uniform sampler2D to;
  uniform float mixAmount; uniform float power; uniform vec2 size; uniform float radius;
  varying vec2 vUv;
  void main() {
    vec2 p = abs((vUv - 0.5) * size) - size * 0.5 + radius;
    float d = length(max(p, 0.0)) - radius;
    float alpha = 1.0 - smoothstep(-0.004, 0.004, d);
    if (alpha < 0.01) discard;
    float edge = 1.0 - mixAmount;
    vec3 a = texture2D(from, vUv + vec2(mixAmount * 0.12, 0.0)).rgb;
    vec3 b = texture2D(to, vUv).rgb;
    vec3 color = mix(a, b, step(edge, vUv.x));
    float line = (1.0 - smoothstep(0.0, 0.008, abs(vUv.x - edge))) * step(0.001, mixAmount) * step(mixAmount, 0.999);
    color = mix(color, vec3(0.35, 0.75, 1.0), line);
    gl_FragColor = vec4(color * power, alpha);
    #include <colorspace_fragment>
  }
`

function createScreen(width: number, height: number, radius: number) {
  const material = new ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: screenFragment,
    transparent: true,
    uniforms: {
      from: { value: null }, to: { value: null }, mixAmount: { value: 0 }, power: { value: 0 },
      size: { value: new Vector2(width, height) }, radius: { value: radius },
    },
  })
  return { mesh: new Mesh(new PlaneGeometry(width, height), material), material }
}

/** A flat slab with properly round corners and a soft edge, centred on the origin. */
function slab(width: number, height: number, depth: number, radius: number, bevel = 0.012) {
  const w = width / 2 - bevel
  const h = height / 2 - bevel
  const shape = new Shape()
  shape.moveTo(-w + radius, -h)
  shape.lineTo(w - radius, -h)
  shape.absarc(w - radius, -h + radius, radius, -Math.PI / 2, 0, false)
  shape.lineTo(w, h - radius)
  shape.absarc(w - radius, h - radius, radius, 0, Math.PI / 2, false)
  shape.lineTo(-w + radius, h)
  shape.absarc(-w + radius, h - radius, radius, Math.PI / 2, Math.PI, false)
  shape.lineTo(-w, -h + radius)
  shape.absarc(-w + radius, -h + radius, radius, Math.PI, Math.PI * 1.5, false)
  const inner = depth - bevel * 2
  const geometry = new ExtrudeGeometry(shape, { depth: inner, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 14 })
  geometry.translate(0, 0, -inner / 2)
  return geometry
}

function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, 'rgba(70,160,255,0.75)')
  gradient.addColorStop(0.45, 'rgba(40,110,255,0.22)')
  gradient.addColorStop(1, 'rgba(0,0,0,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 256, 256)
  return new CanvasTexture(canvas)
}

async function tileTexture(tile: TileSpec) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')!
  context.fillStyle = tile.background
  context.fillRect(0, 0, 256, 256)
  if (tile.path) {
    context.translate(56, 56)
    context.scale(6, 6)
    context.fillStyle = tile.color ?? '#fff'
    context.fill(new Path2D(tile.path))
  } else if (tile.image) {
    const image = new Image()
    image.src = tile.image
    await image.decode()
    context.drawImage(image, 34, 34, 188, 188)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export function createDeviceScene(canvas: HTMLCanvasElement, options: DeviceSceneOptions) {
  const host = canvas.parentElement!
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.42

  const camera = new PerspectiveCamera(30, 1, 0.1, 50)
  const key = new DirectionalLight(0xffffff, 1.5)
  key.position.set(-3, 5, 5)
  const rimBlue = new PointLight(0x3aa0ff, 34, 14)
  rimBlue.position.set(-3.4, 1.6, -2.4)
  const rimViolet = new PointLight(0x8b5cf6, 24, 14)
  rimViolet.position.set(3.8, 1.4, -1.6)
  scene.add(key, rimBlue, rimViolet)

  const rig = new Group()
  rig.position.x = -0.22
  scene.add(rig)

  const metal = new MeshStandardMaterial({ color: 0x8e99ab, metalness: 0.92, roughness: 0.34 })
  const dark = new MeshStandardMaterial({ color: 0x0b0e15, metalness: 0.3, roughness: 0.55 })

  // Laptop
  const laptop = new Group()
  const base = new Mesh(slab(3.3, 2.2, 0.12, 0.11, 0.02).rotateX(-Math.PI / 2), metal)
  const deck = new Mesh(new RoundedBoxGeometry(2.94, 0.012, 1.04, 2, 0.006), dark)
  deck.position.set(0, 0.06, -0.32)
  const keyGeometry = new RoundedBoxGeometry(0.17, 0.03, 0.15, 2, 0.012)
  const keyMaterial = new MeshStandardMaterial({ color: 0x1b2130, metalness: 0.2, roughness: 0.6, emissive: new Color(0x1c5fc4), emissiveIntensity: 0.1 })
  const keys = new InstancedMesh(keyGeometry, keyMaterial, 14 * 5)
  const placer = new Object3D()
  for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 14; column += 1) {
      placer.position.set(-1.33 + column * 0.2046, 0.075, -0.7 + row * 0.19)
      placer.updateMatrix()
      keys.setMatrixAt(row * 14 + column, placer.matrix)
    }
  }
  const trackpad = new Mesh(new RoundedBoxGeometry(1.12, 0.008, 0.66, 2, 0.004), new MeshStandardMaterial({ color: 0x77818f, metalness: 0.85, roughness: 0.42 }))
  trackpad.position.set(0, 0.061, 0.64)

  const hinge = new Group()
  hinge.position.set(0, 0.07, -1.06)
  const lid = new Mesh(slab(3.3, 2.14, 0.07, 0.1), metal)
  lid.position.set(0, 1.07, 0)
  const bezel = new Mesh(slab(3.24, 2.08, 0.01, 0.08, 0.003), dark)
  bezel.position.set(0, 1.07, 0.033)
  const laptopScreen = createScreen(3.1, 1.9375, 0.04)
  laptopScreen.mesh.position.set(0, 1.085, 0.041)
  hinge.add(lid, bezel, laptopScreen.mesh)
  laptop.add(base, deck, keys, trackpad, hinge)
  laptop.position.set(-0.3, -0.95, 0)
  rig.add(laptop)

  // Phone
  const phone = new Group()
  const phoneBody = new Mesh(slab(0.88, 1.5, 0.085, 0.115), dark)
  const phoneFrame = new Mesh(slab(0.915, 1.535, 0.062, 0.125), metal)
  const phoneScreen = createScreen(0.81, 1.44, 0.09)
  phoneScreen.mesh.position.z = 0.0445
  phone.add(phoneFrame, phoneBody, phoneScreen.mesh)
  rig.add(phone)

  // Light pooling under the laptop
  const glow = glowTexture()
  const floor = new Mesh(new PlaneGeometry(6.4, 4.6), new MeshBasicMaterial({ map: glow, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.6 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -1.05
  rig.add(floor)

  // Tool tiles that orbit in front of and behind the laptop
  const tileGeometry = slab(0.5, 0.5, 0.1, 0.1, 0.016)
  const tileFace = new PlaneGeometry(0.37, 0.37)
  const tiles = options.tiles.map((tile) => {
    const group = new Group()
    const face = new MeshBasicMaterial({ transparent: true, opacity: 0 })
    const front = new Mesh(tileFace, face)
    front.position.z = 0.052
    group.add(new Mesh(tileGeometry, new MeshStandardMaterial({ color: tile.background, metalness: 0.35, roughness: 0.35 })), front)
    rig.add(group)
    return { group, face }
  })

  let disposed = false
  const textures: Texture[] = [glow]
  const loader = new TextureLoader()
  const load = async (url: string) => {
    const texture = await loader.loadAsync(url)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    textures.push(texture)
    return texture
  }
  let laptopTextures: Texture[] = []
  let phoneTextures: Texture[] = []

  // Motion state
  const pointer = { x: 0, y: 0 }
  const look = { x: 0, y: 0 }
  let drag = 0
  let dragTarget = 0
  let dragStart: number | null = null
  let lidProgress = options.reducedMotion ? 1 : 0
  let elapsed = 0
  let previous = 0
  let frame = 0
  let visible = false
  let ready = false

  const scrollTarget = () => {
    if (options.reducedMotion) return 1
    const top = host.getBoundingClientRect().top
    return MathUtils.clamp((window.innerHeight * 0.88 - top) / (window.innerHeight * 0.62), 0, 1)
  }

  const setScreen = (material: ShaderMaterial, list: Texture[], offset: number) => {
    if (!list.length) return
    const time = options.reducedMotion ? 0 : elapsed + offset
    const index = Math.floor(time / SCREEN_SECONDS)
    const local = (time % SCREEN_SECONDS) / SCREEN_SECONDS
    material.uniforms.from.value = list[index % list.length]
    material.uniforms.to.value = list[(index + 1) % list.length]
    material.uniforms.mixAmount.value = options.reducedMotion ? 0 : MathUtils.smootherstep(local, 0.78, 1)
  }

  const draw = (delta: number) => {
    const ease = (rate: number) => (options.reducedMotion ? 1 : 1 - Math.exp(-rate * delta))
    lidProgress += (scrollTarget() - lidProgress) * ease(5)
    look.x += (pointer.x - look.x) * ease(4)
    look.y += (pointer.y - look.y) * ease(4)
    if (dragStart === null) dragTarget *= Math.exp(-1.5 * delta)
    drag += (dragTarget - drag) * ease(9)

    const opened = MathUtils.smoothstep(lidProgress, 0, 1)
    hinge.rotation.x = MathUtils.lerp(LID_CLOSED, LID_OPEN, opened)
    laptopScreen.material.uniforms.power.value = MathUtils.smoothstep(opened, 0.35, 0.8)
    phoneScreen.material.uniforms.power.value = MathUtils.smoothstep(opened, 0.45, 0.95)
    setScreen(laptopScreen.material, laptopTextures, 0)
    setScreen(phoneScreen.material, phoneTextures, SCREEN_SECONDS / 2)

    const sway = options.reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.06
    rig.rotation.y = MathUtils.lerp(-0.95, -0.3, opened) + sway + look.x * 0.2 + drag
    rig.rotation.x = 0.2 + look.y * 0.08
    const bob = options.reducedMotion ? 0 : Math.sin(elapsed * 0.9)
    phone.position.set(1.95, MathUtils.lerp(-1.1, -0.12, opened) + bob * 0.045, 0.75)
    phone.rotation.set(-0.06, 0.1 - look.x * 0.12, 0.05 + bob * 0.012)

    tiles.forEach(({ group }, index) => {
      // The orbit is tilted, so tiles pass behind the open lid at the top and in front of the desk below.
      const angle = (index / tiles.length) * Math.PI * 2 + (options.reducedMotion ? 0.5 : elapsed * 0.17 + 0.5)
      const reach = MathUtils.lerp(0.6, 1, opened)
      const size = MathUtils.smoothstep(opened, 0.2 + index * 0.08, 0.6 + index * 0.08)
      group.visible = size > 0.05
      group.position.set(Math.cos(angle) * 2.35 * reach, 0.18 + Math.sin(angle) * 1.5 * reach, -Math.sin(angle) * (Math.sin(angle) < 0 ? 2.3 : 1.25))
      group.rotation.set(-rig.rotation.x, -rig.rotation.y + Math.cos(angle) * 0.3, 0)
      group.scale.setScalar(Math.max(0.001, size))
    })
    renderer.render(scene, camera)
  }

  const loop = (now: number) => {
    frame = 0
    if (!visible || disposed) return
    const delta = Math.min((now - previous) / 1000, 0.05)
    previous = now
    elapsed += delta
    draw(delta)
    if (!options.reducedMotion) frame = requestAnimationFrame(loop)
  }
  const start = () => {
    if (frame || !visible || disposed || !ready) return
    previous = performance.now()
    frame = requestAnimationFrame(loop)
  }

  const resize = () => {
    const { width, height } = host.getBoundingClientRect()
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 480 ? 1.75 : 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    const distance = 9.3 * Math.max(1, 1.17 / camera.aspect)
    camera.position.set(0, 0.45, distance)
    camera.lookAt(0, 0.08, 0)
    camera.updateProjectionMatrix()
    if (ready) draw(0)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    if (dragStart !== null) dragTarget = MathUtils.clamp((event.clientX - dragStart) / 170, -1.5, 1.5)
  }
  const onPointerDown = (event: PointerEvent) => {
    dragStart = event.clientX - dragTarget * 170
    canvas.setPointerCapture(event.pointerId)
  }
  const onPointerUp = () => { dragStart = null }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(host)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    start()
  }, { rootMargin: '80px' })
  visibilityObserver.observe(host)
  if (!options.reducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)
  }

  void Promise.all([
    Promise.all(options.laptopScreens.map(load)),
    Promise.all(options.phoneScreens.map(load)),
    Promise.all(options.tiles.map(tileTexture)),
  ]).then(([laptopList, phoneList, tileList]) => {
    textures.push(...tileList)
    if (disposed) {
      textures.forEach((texture) => texture.dispose())
      return
    }
    laptopTextures = laptopList
    phoneTextures = phoneList
    tileList.forEach((texture, index) => {
      tiles[index].face.map = texture
      tiles[index].face.opacity = 1
      tiles[index].face.needsUpdate = true
    })
    // Upload up front so the first screen change does not stutter.
    textures.forEach((texture) => renderer.initTexture(texture))
    ready = true
    resize()
    start()
    options.onReady()
  }).catch((error: unknown) => console.warn('3D scene images did not load', error))

  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    visibilityObserver.disconnect()
    window.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('pointerdown', onPointerDown)
    canvas.removeEventListener('pointerup', onPointerUp)
    canvas.removeEventListener('pointercancel', onPointerUp)
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return
      object.geometry.dispose()
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      materials.forEach((material) => material.dispose())
    })
    keys.dispose()
    textures.forEach((texture) => texture.dispose())
    environment.dispose()
    room.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}
