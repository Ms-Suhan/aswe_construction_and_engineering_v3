import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  AmbientLight,
  BackSide,
  BufferGeometry,
  Clock,
  Color,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  Points,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import { LAND_DOTS } from "./landDots";
import "./LocationGlobe.css";

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

const defaultTheme = {
  globeColor: "#141210", // ocean / sphere (warm near-black)
  landColor: "#e2c286", // the dots that make up countries (gold)
  landOpacity: 0.7,
  atmosphereColor: "#c9a45c", // glow around the globe (gold)
  pinColor: "#f0cf8e", // pins, rings and label text (light gold)
};

const RADIUS = 100;
const DOT_SIZE = 0.7; // land dot diameter in globe units
const FOV = 45;
const RING_PERIOD = 1.6; // seconds per pulse

/* lat/lng -> point on (or above) the globe */
function toVector(lat, lng, altitude = 0) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const r = RADIUS * (1 + altitude);
  return new Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

// Built once and shared: the land-dot positions never change
let landGeometry = null;
function getLandGeometry() {
  if (landGeometry) return landGeometry;
  const positions = new Float32Array((LAND_DOTS.length / 2) * 3);
  for (let i = 0, j = 0; i < LAND_DOTS.length; i += 2, j += 3) {
    const v = toVector(LAND_DOTS[i] / 10, LAND_DOTS[i + 1] / 10, 0.002);
    positions[j] = v.x;
    positions[j + 1] = v.y;
    positions[j + 2] = v.z;
  }
  landGeometry = new BufferGeometry();
  landGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  return landGeometry;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * @param {object}  props
 * @param {Array}   props.locations         list from globeLocations.js
 * @param {object}  [props.initialView]     { lat, lng } the globe opens on (default: central India)
 * @param {number}  [props.cameraDistance]  smaller = more zoomed in (default 300, try 240 for India)
 * @param {boolean} [props.autoRotate]      default true
 * @param {number}  [props.autoRotateSpeed] default 0.4
 * @param {object}  [props.theme]           override any colour in defaultTheme
 * @param {string}  [props.className]       extra class for the outer div
 */
export function LocationGlobe({
  locations,
  initialView = { lat: 22, lng: 78 },
  cameraDistance = 300,
  autoRotate = true,
  autoRotateSpeed = 0.4,
  theme,
  className = "",
}) {
  const rootRef = useRef(null);
  const canvasHostRef = useRef(null);
  const labelRefs = useRef([]);

  const t = { ...defaultTheme, ...theme };
  // Rebuild the scene only when these actually change
  const locKey = JSON.stringify(locations.map((l) => [l.lat, l.lng, l.color]));
  const themeKey = JSON.stringify(t);

  useEffect(() => {
    const host = canvasHostRef.current;
    const root = rootRef.current;
    if (!host || !root) return;

    /* ---------- renderer ---------- */
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    const renderer = new WebGLRenderer({
      antialias: pixelRatio < 1.5, // high-density screens don't need it
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(pixelRatio);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new Scene();
    const camera = new PerspectiveCamera(FOV, 1, 1, 2000);
    camera.position.copy(toVector(initialView.lat, initialView.lng).setLength(cameraDistance));
    camera.lookAt(0, 0, 0);
    scene.add(camera);

    // Lights travel with the camera so the globe always looks the same
    scene.add(new AmbientLight(0xffffff, 0.55));
    const key = new DirectionalLight(0xffffff, 0.9);
    key.position.set(-400, 100, 400);
    camera.add(key);
    const fill = new DirectionalLight(0xe3c48a, 0.35);
    fill.position.set(300, -200, 200);
    camera.add(fill);

    const disposables = [];

    /* ---------- sphere ---------- */
    const sphereGeo = new SphereGeometry(RADIUS, 64, 64);
    const sphereMat = new MeshPhongMaterial({
      color: new Color(t.globeColor),
      emissive: new Color(t.globeColor),
      emissiveIntensity: 0.05,
      shininess: 6,
      specular: new Color("#3a2f1c"),
    });
    scene.add(new Mesh(sphereGeo, sphereMat));
    disposables.push(sphereGeo, sphereMat);

    /* ---------- atmosphere glow ---------- */
    const atmoGeo = new SphereGeometry(RADIUS * 1.13, 48, 48);
    const atmoMat = new ShaderMaterial({
      uniforms: { uColor: { value: new Color(t.atmosphereColor) } },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0) * 0.9;
          gl_FragColor = vec4(uColor, 1.0) * intensity;
        }`,
      side: BackSide,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new Mesh(atmoGeo, atmoMat));
    disposables.push(atmoGeo, atmoMat);

    /* ---------- land dots: ONE draw call for ~10k dots ---------- */
    const dotMat = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color(t.landColor) },
        uOpacity: { value: t.landOpacity },
        uSize: { value: DOT_SIZE },
        uScale: { value: 1 },
      },
      vertexShader: /* glsl */ `
        uniform float uSize;
        uniform float uScale;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = uSize * uScale / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          if (dot(c, c) > 0.25) discard;
          gl_FragColor = vec4(uColor, uOpacity);
        }`,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new Points(getLandGeometry(), dotMat));
    disposables.push(dotMat);

    /* ---------- pins + pulsing rings ---------- */
    const pinGeo = new SphereGeometry(0.9, 12, 12);
    const ringGeo = new RingGeometry(0.85, 1, 48);
    disposables.push(pinGeo, ringGeo);

    const rings = [];
    const anchors = [];
    locations.forEach((loc, i) => {
      const color = new Color(loc.color ?? t.pinColor);

      const pinMat = new MeshBasicMaterial({ color });
      const pin = new Mesh(pinGeo, pinMat);
      pin.position.copy(toVector(loc.lat, loc.lng, 0.006));
      scene.add(pin);

      const ringMat = new MeshBasicMaterial({
        color,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
      });
      const ring = new Mesh(ringGeo, ringMat);
      const surface = toVector(loc.lat, loc.lng, 0.003);
      ring.position.copy(surface);
      ring.lookAt(surface.clone().multiplyScalar(2)); // lie flat on the globe
      scene.add(ring);
      rings.push({ ring, mat: ringMat, phase: (i * 0.37) % 1 });

      disposables.push(pinMat, ringMat);
      anchors.push(toVector(loc.lat, loc.lng, 0.02));
    });

    /* ---------- controls ---------- */
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.5;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = autoRotateSpeed;
    controls.minPolarAngle = Math.PI / 3.5;
    controls.maxPolarAngle = Math.PI - Math.PI / 3;
    // Let phones still scroll the page vertically when a finger starts on the globe
    renderer.domElement.style.touchAction = "pan-y";

    /* ---------- sizing ---------- */
    let width = 1;
    let height = 1;
    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      // pixels per globe-unit at distance 1, so dots keep a fixed size on the globe
      dotMat.uniforms.uScale.value =
        (height * pixelRatio) / (2 * Math.tan(((FOV / 2) * Math.PI) / 180));
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    /* ---------- frame loop (only while on screen) ---------- */
    const clock = new Clock();
    const tmp = new Vector3();
    const camDir = new Vector3();
    const normal = new Vector3();
    let frame = 0;
    let running = false;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      controls.update();

      rings.forEach(({ ring, mat, phase }) => {
        const p = (elapsed / RING_PERIOD + phase) % 1;
        ring.scale.setScalar(1 + p * 3);
        mat.opacity = 1 - p;
      });

      camDir.copy(camera.position).normalize();
      anchors.forEach((anchor, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        const facing = normal.copy(anchor).normalize().dot(camDir);
        el.style.opacity = String(Math.min(1, Math.max(0, (facing - 0.15) / 0.2)));
        tmp.copy(anchor).project(camera);
        el.style.transform = `translate3d(${((tmp.x + 1) / 2) * width}px, ${((1 - tmp.y) / 2) * height}px, 0)`;
      });

      renderer.render(scene, camera);
    };

    const loop = () => {
      renderFrame();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      clock.start();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    renderFrame(); // draw once right away
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(root);

    /* ---------- cleanup ---------- */
    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locKey, themeKey, initialView.lat, initialView.lng, cameraDistance, autoRotate, autoRotateSpeed]);

  return (
    <div ref={rootRef} className={`lg-root ${className}`}>
      <div ref={canvasHostRef} className="lg-canvas" />
      <div className="lg-labels">
        {locations.map((loc, i) => (
          <div
            key={loc.id}
            className="lg-anchor"
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
          >
            <LocationLabel location={loc} pinColor={t.pinColor} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Label card                                                          */
/* ------------------------------------------------------------------ */

function LocationLabel({ location, pinColor }) {
  const side = location.labelPosition ?? "top";
  const vertical = side === "top" || side === "bottom";

  return (
    <div className={`lg-side lg-side--${side}`}>
      <div className="lg-card">
        <p className="lg-name">{location.name}</p>
        <p className="lg-text" style={{ color: location.color ?? pinColor }}>
          {location.label}
        </p>
      </div>
      <span className={`lg-stem ${vertical ? "lg-stem--v" : "lg-stem--h"}`} />
    </div>
  );
}

export default LocationGlobe;
