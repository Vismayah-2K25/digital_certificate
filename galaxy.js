const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.z = 50;

const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = 0;
renderer.domElement.style.left = 0;
renderer.domElement.style.zIndex = 0;
document.body.appendChild(renderer.domElement);

const starTexture = new THREE.TextureLoader().load('https://threejs.org/examples/textures/sprites/circle.png');
const starCount = 2000;
const positions = [];
const speeds = [];

const geometry = new THREE.BufferGeometry();

for (let i = 0; i < starCount; i++) {
  const x = (Math.random() - 0.5) * 400;
  const y = (Math.random() - 0.5) * 400;
  const z = (Math.random() - 0.5) * 400;
  positions.push(x, y, z);
  speeds.push((Math.random() + 0.5) * 0.05);
}

geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
  size: 0.7,
  map: starTexture,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

const stars = new THREE.Points(geometry, material);
scene.add(stars);

function animate() {
  requestAnimationFrame(animate);
  const pos = geometry.attributes.position.array;

  for (let i = 0; i < starCount; i++) {
    pos[i * 3 + 1] -= speeds[i];
    if (pos[i * 3 + 1] < -200) {
      pos[i * 3 + 1] = 200;
    }
  }

  geometry.attributes.position.needsUpdate = true;
  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
