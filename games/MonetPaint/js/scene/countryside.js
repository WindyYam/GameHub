import * as THREE from "three";
const mapSize = 2048;
const mapSpan = 144;
function createCountryside(meadow, sun, heightAt, rand) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = mapSize;
  const ctx = canvas.getContext("2d");
  const tile = mapSize / 16;
  for (let x = 0; x < mapSize; x += tile) {
    for (let y = 0; y < mapSize; y += tile) {
      ctx.drawImage(meadow.image, x, y, tile, tile);
    }
  }
  ctx.translate(mapSize / 2, mapSize / 2);
  ctx.scale(mapSize / mapSpan, mapSize / mapSpan);
  ctx.lineCap = "round";
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = meadow.anisotropy;
  const castShadow = (x, z, width, height) => {
    ctx.strokeStyle = "rgba(31,61,84,0.48)";
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, z);
    ctx.lineTo(x - sun.x * height / sun.y, z - sun.z * height / sun.y);
    ctx.stroke();
  };
  const positions = [];
  const colors = [];
  const foundations = [];
  const color = new THREE.Color();
  function cottage(x, z, angle, scale, church) {
    const base = heightAt(x, z);
    foundations.push(new THREE.Vector2(x, z));
    const cos = Math.cos(angle) * scale;
    const sin = Math.sin(angle) * scale;
    const face = (pigment, a, b, c, d) => {
      color.set(pigment);
      for (const [u, v, w] of d ? [a, b, c, a, c, d] : [a, b, c]) {
        positions.push(x + u * cos - w * sin, base + v * scale, z + u * sin + w * cos);
        colors.push(color.r, color.g, color.b);
      }
    };
    const block = (u, w, dx, dz, low, high, pigment) => {
      const l = u - dx, r = u + dx, f = w + dz, b = w - dz;
      face(pigment, [l, low, f], [r, low, f], [r, high, f], [l, high, f]);
      face(pigment, [r, low, b], [l, low, b], [l, high, b], [r, high, b]);
      face(pigment, [l, low, b], [l, low, f], [l, high, f], [l, high, b]);
      face(pigment, [r, low, f], [r, low, b], [r, high, b], [r, high, f]);
      face(pigment, [l, high, f], [r, high, f], [r, high, b], [l, high, b]);
    };
    const opening = (u, z2, halfWidth, sill, pigment) => {
      const left = u - halfWidth, right = u + halfWidth, top = eave - 0.1;
      face(pigment, [left, sill, z2], [right, sill, z2], [right, top, z2], [left, top, z2]);
    };
    const plaster = ["#f4dec0", "#e3bc91", "#f3d5af", "#e2ded3"][Math.floor(rand() * 4)];
    const roof = church ? "#46566c" : ["#ad482d", "#bd6641", "#635d70", "#93392b"][Math.floor(rand() * 4)];
    const eave = church ? 0.86 : 0.48 + rand() * 0.23;
    const ridge = eave + 0.34;
    block(0, 0, 0.54, 0.34, -0.64, eave, plaster);
    face(roof, [-0.59, eave, -0.39], [-0.59, ridge, 0], [0.59, ridge, 0], [0.59, eave, -0.39]);
    face(roof, [-0.59, ridge, 0], [-0.59, eave, 0.39], [0.59, eave, 0.39], [0.59, ridge, 0]);
    for (const side of [-1, 1]) {
      const end = side * 0.54;
      face(plaster, [end, eave, side * 0.34], [end, eave, -side * 0.34], [end, ridge, 0]);
      const gable = side * 0.545;
      face(
        "#575768",
        [gable, eave, -0.05],
        [gable, eave, 0.05],
        [gable, eave + 0.13, 0.05],
        [gable, eave + 0.13, -0.05]
      );
      for (const u of [-0.33, 0, 0.33]) {
        const sill = u === 0 ? -0.21 : eave - 0.31;
        if (u !== 0) opening(u, side * 0.345, 0.11, sill, "#587571");
        opening(u, side * 0.351, 0.052, sill, "#2e384a");
      }
    }
    if (church) {
      block(0.42, 0, 0.21, 0.21, -0.56, 1.66, plaster);
      block(0.42, 0, 0.22, 0.22, 1.37, 1.53, "#53606b");
      const corners = [[0.18, 1.66, 0.24], [0.66, 1.66, 0.24], [0.66, 1.66, -0.24], [0.18, 1.66, -0.24]];
      corners.forEach((p, i) => face(roof, p, corners[(i + 1) % 4], [0.42, 2.54, 0]));
      castShadow(x + cos * 0.42, z + sin * 0.42, 0.35 * scale, 2 * scale);
    } else {
      block(-0.34, 0.07, 0.064, 0.067, eave, ridge + 0.17, "#ad704f");
    }
    castShadow(x, z, scale * 0.95, scale * eave);
  }
  for (const [azimuth, distance, count] of [
    [-2.64, 28, 8],
    [-1.97, 36, 7],
    [-1.26, 25, 9],
    [-0.46, 34, 8],
    [0.34, 23, 7],
    [1.12, 31, 11],
    [1.96, 26, 8],
    [2.7, 39, 9]
  ]) {
    const sx = Math.cos(azimuth), sz = Math.sin(azimuth);
    const along = (t, offset) => {
      const r = distance + offset + 1.12 * Math.sin(t * 0.36 + azimuth);
      return { x: sx * r - sz * t, z: sz * r + sx * t };
    };
    ctx.beginPath();
    for (let t = -17; t <= 17; t += 0.25) {
      const p = along(t, 0);
      ctx.lineTo(p.x, p.z);
    }
    ctx.strokeStyle = "rgba(255,227,170,0.88)";
    ctx.lineWidth = 0.39;
    ctx.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i - Math.floor(count / 2)) * 1.55;
      const church = i === Math.floor(count / 2);
      for (const side of [-1, 1]) {
        if (side === -1 && (church || rand() < 0.44)) continue;
        const p = along(t + rand() * 0.31, side * (0.81 + rand() * 0.85));
        cottage(
          p.x,
          p.z,
          azimuth + Math.PI / 2 + rand() * 0.46 - 0.23,
          church ? 1.24 : 0.74 + rand() * 0.39,
          church
        );
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const villages = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide
  }));
  villages.name = "HillsideVillages";
  const nearBuilding = (x, z) => foundations.some((p) => (p.x - x) ** 2 + (p.y - z) ** 2 < 1.28);
  return { map, mapSpan, villages, castShadow, nearBuilding };
}
export {
  createCountryside
};
