import { readFile } from "node:fs/promises";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const glbPath =
  "/home/ubuntu/webdev-static-assets/tes/tukwila-model/tukwila-structural-frame.glb";
const bytes = await readFile(glbPath);
const loader = new GLTFLoader();

const gltf = await new Promise((resolve, reject) => {
  loader.parse(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
    "",
    resolve,
    reject
  );
});

let meshCount = 0;
let triangleCount = 0;
gltf.scene.traverse(node => {
  if (!node.isMesh) return;
  meshCount += 1;
  const position = node.geometry.getAttribute("position");
  triangleCount += node.geometry.index
    ? node.geometry.index.count / 3
    : position.count / 3;
});

if (!meshCount || !triangleCount)
  throw new Error("The GLB parsed without renderable mesh geometry.");
console.log(
  JSON.stringify({ parsed: true, meshCount, triangleCount }, null, 2)
);
