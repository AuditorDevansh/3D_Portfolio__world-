"use client";

import { useEffect, useRef } from "react";
import * as T from "three";

type Status = "loading" | "ready" | "fallback";
type Props = { stop: number; onStatus: (status: Status) => void };
const v = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const routes = [v(-5.7,.55,2.1),v(-3.5,.55,1.15),v(-1,.55,1.75),v(1,.55,.8),v(2,.55,-.75),v(4.6,.55,-1.15),v(5.8,.55,-2.5)];
const route = new T.CatmullRomCurve3(routes);
const stations = [
  { t: .02, x: -5.1, z: 3.2, color: "#f0d2ad", camera: v(9,7.7,13.25), look: v(0,.08,0) },
  { t: .19, x: -3.7, z: -1.8, color: "#83dbbe", camera: v(2.9,6.1,10.6), look: v(-2.1,.55,-.9) },
  { t: .60, x: .3, z: -2.45, color: "#d8bcff", camera: v(6.4,5.1,7.6), look: v(.95,.7,-.9) },
  { t: .87, x: 4.1, z: .8, color: "#ffbd76", camera: v(9.3,5.8,7.6), look: v(3.1,.8,.21) },
];

export default function GuidedWorld({ stop, onStatus }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const currentStop = useRef(stop);
  const invalidate = useRef<(() => void) | null>(null);
  currentStop.current = stop;
  useEffect(() => { invalidate.current?.(); }, [stop]);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      onStatus("fallback");
      return;
    }
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.setClearAlpha(0);
    host.appendChild(renderer.domElement);

    const scene = new T.Scene();
    scene.add(new T.HemisphereLight("#fff0d8", "#4f3659", 2.2));
    const sun = new T.DirectionalLight("#ffe2b5", 2.5);
    sun.position.set(-2,10,5);
    scene.add(sun);
    const fill = new T.DirectionalLight("#df7c62", 1.15);
    fill.position.set(6,2,-5);
    scene.add(fill);
    const material = (color: string, emissive = false) => new T.MeshStandardMaterial({
      color, roughness: .8, metalness: .04, flatShading: true,
      ...(emissive ? { emissive: color, emissiveIntensity: .55 } : {}),
    });
    function box(parent: T.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, m: T.Material) {
      const mesh = new T.Mesh(new T.BoxGeometry(w,h,d), m);
      mesh.position.set(x,y,z);
      parent.add(mesh);
      return mesh;
    }
    function cylinder(parent: T.Object3D, x: number, y: number, z: number, top: number, bottom: number, h: number, sides: number, m: T.Material) {
      const mesh = new T.Mesh(new T.CylinderGeometry(top,bottom,h,sides), m);
      mesh.position.set(x,y,z);
      parent.add(mesh);
      return mesh;
    }
    const slate = material("#453445"), steel = material("#71505a"), dark = material("#35281f");
    const pearl = material("#ffeed9"), trackMat = material("#f6d0af");
    const base = cylinder(scene,0,-.6,0,7.25,6.55,1.4,8,material("#6e3b49"));
    base.scale.z = .72;
    base.rotation.y = Math.PI / 8;
    const surface = cylinder(scene,0,.11,0,7.1,7.25,.23,8,material("#9d624e"));
    surface.scale.z = .72;
    surface.rotation.y = Math.PI / 8;
    const bottom = cylinder(scene,0,-1.43,0,6.56,4.1,.28,8,material("#4b2939"));
    bottom.scale.z = .72;
    bottom.rotation.y = Math.PI / 8;
    const grid = new T.GridHelper(24,16,"#955d57","#825350");
    grid.position.y = -1.67;
    (grid.material as T.Material).transparent = true;
    (grid.material as T.Material).opacity = .15;
    scene.add(grid);
    // Quiet, layered topography gives the stations a landscape rather than a dashboard card.
    const ridgeA = material("#995d64"), ridgeB = material("#b87862"), ridgeC = material("#765062");
    const ridges = [
      [-5.0,-1.20,-4.5,2.5,2.1,1.8], [-2.35,-1.22,-5.65,3.3,2.3,2.1],
      [1.0,-1.32,-5.9,2.8,1.9,1.7], [4.6,-1.40,-5.85,3.7,2.5,2.3],
      [7.0,-1.33,-3.7,2.1,1.85,1.5],
    ];
    ridges.forEach(([x,y,z,w,h,d], i) => {
      const hill = cylinder(scene,x,y,z,.2,1,1,5,[ridgeA,ridgeB,ridgeC][i%3]);
      hill.scale.set(w,h,d);
      hill.rotation.y = i*.71;
    });
    const embankment = material("#a67457");
    for (let i=0;i<11;i+=1) {
      const x=-6.2+i*1.12;
      const front = 3.0 + Math.sin(i*1.6)*.42;
      if (i===1 || i===9) continue;
      const stone=cylinder(scene,x,.27,front,.07,.17,.14+(i%3)*.04,5,embankment);
      stone.rotation.y=i*.4;
    }
    // Rail sleepers and a pair of offset centerlines. Everything follows one route.
    for (let i = 0; i <= 40; i += 1) {
      const point = route.getPointAt(i/40);
      const step = route.getTangentAt(i/40);
      const tie = box(scene, point.x,.32,point.z,.9,.09,.15,dark);
      tie.rotation.y = Math.atan2(step.x,step.z);
    }
    [-.28,.28].forEach((side) => {
      const points = Array.from({ length: 61 }, (_, i) => {
        const p = route.getPointAt(i/60);
        const t = route.getTangentAt(i/60);
        return v(p.x+t.z*side,.4,p.z-t.x*side);
      });
      scene.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points), 70, .037, 5, false), trackMat));
    });

    // Signals are located on the stops they describe, not scattered decoration.
    const halos: T.Mesh<T.RingGeometry,T.MeshBasicMaterial>[] = [];
    stations.forEach((station, i) => {
      const {x,z,color} = station;
      const bright = material(color,true);
      box(scene,x,.27,z, i === 0 ? 1.1 : 2.1,.13,i === 0 ? .84 : 1.7,dark);
      box(scene,x,.35,z, i === 0 ? .9 : 1.85,.08,i === 0 ? .65 : 1.48,steel);
      const halo = new T.Mesh(new T.RingGeometry(i === 0 ? .65 : 1.14,i === 0 ? .70 : 1.19,32), new T.MeshBasicMaterial({color, side:T.DoubleSide, transparent:true}));
      halo.rotation.x = -Math.PI/2;
      halo.position.set(x,.345,z);
      scene.add(halo);
      halos.push(halo);

      if (i === 0) {
        box(scene,x,.94,z,.12,1.1,.12,steel);
        const sign = box(scene,x,1.37,z,.6,.32,.13,bright);
        sign.rotation.y = -.25;
      } else if (i === 1) {
        box(scene,x,1.15,z,1.02,1.52,.78,slate);
        box(scene,x,1.64,z,1.17,.14,.94,trackMat);
        box(scene,x,2.02,z,.69,.64,.54,steel);
        box(scene,x,2.39,z,.89,.12,.68,bright);
        box(scene,x,2.66,z,.08,.48,.08,trackMat);
        cylinder(scene,x,2.94,z,.1,.1,.13,6,bright);
        for (let row = 0; row < 3; row += 1) {
          box(scene,x,.75+row*.25,z+.402,.63,.07,.03,bright);
          box(scene,x+.522,.75+row*.25,z,.03,.07,.41,bright);
        }
      } else if (i === 2) {
        box(scene,x,.79,z,1.3,.78,.9,slate);
        for (let row = 0; row < 3; row += 1) box(scene,x,.55+row*.24,z+.46,.83,.067,.04,bright);
        cylinder(scene,x,1.36,z,.46,.59,.43,8,steel);
        const dish = cylinder(scene,x+.08,1.75,z,.55,.31,.22,12,bright);
        dish.rotation.z = -.5;
        const sensor = box(scene,x+.24,1.94,z,.12,.43,.12,pearl);
        sensor.rotation.z = -.5;
      } else {
        cylinder(scene,x,1.15,z,.46,.65,1.52,6,slate);
        cylinder(scene,x,1.91,z,.48,.45,.19,6,bright);
        cylinder(scene,x,2.17,z,.16,.59,.39,6,steel);
        const cap = new T.Mesh(new T.OctahedronGeometry(.28), bright);
        cap.position.set(x,2.6,z);
        scene.add(cap);
      }
    });

    const train = new T.Group();
    scene.add(train);
    const trainBody = material("#fff0db"), trainCab = material("#a73826"), windowMat = material("#372a33");
    box(train,0,.19,0,.55,.28,.88,trainBody);
    box(train,0,.39,-.045,.48,.27,.59,trainCab);
    box(train,0,.545,-.05,.51,.085,.65,trainBody);
    box(train,0,.385,.258,.37,.13,.022,windowMat);
    box(train,0,.19,.45,.25,.07,.025,material("#fff4c8",true));
    [-.26,.26].forEach(x => {
      box(train,x,.39,-.06,.025,.11,.40,windowMat);
      [-.28,.28].forEach(z => {
        const wheel = cylinder(train,x,.058,z,.10,.10,.062,10,dark);
        wheel.rotation.z = Math.PI/2;
      });
    });

    const camera = new T.PerspectiveCamera(42,1,.1,90);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1, height = 1, frame = 0, previous = 0, contextLost = false;
    let progress = stations[currentStop.current].t;
    const look = stations[currentStop.current].look.clone();
    const goal = new T.Vector3();
    const opening = currentStop.current === 0 && !motion.matches;
    camera.position.copy(stations[currentStop.current].camera);
    if (opening) {
      // Enter from a trackside angle; an immediate Start smoothly retargets from this pose.
      camera.position.sub(look)
        .applyAxisAngle(v(0,1,0), -.16)
        .multiplyScalar(1.12)
        .add(look);
      camera.position.y += .58;
    }
    let snap = true;

    function render(now: number) {
      frame = 0;
      if (contextLost) return;
      const selected = currentStop.current;
      const destination = stations[selected];
      const dt = previous ? Math.min((now-previous)/1000,.05) : 1/60;
      previous = now;
      const factor = motion.matches || snap ? 1 : 1-Math.exp(-dt*6.3);
      snap = false;
      const framing = width / height < 1.25 ? 1 + (1.25-width/height)*.45 : 1;
      goal.copy(destination.camera).sub(destination.look).multiplyScalar(framing).add(destination.look);
      camera.position.lerp(goal,factor);
      look.lerp(destination.look,factor);
      camera.lookAt(look);
      progress = T.MathUtils.lerp(progress,destination.t,factor);
      train.position.copy(route.getPointAt(progress));
      const tangent = route.getTangentAt(progress);
      train.rotation.y = Math.atan2(tangent.x,tangent.z);
      halos.forEach((halo,i) => { halo.material.opacity = selected === i ? .95 : .22; });
      renderer.render(scene,camera);
      if (camera.position.distanceToSquared(goal) > .0003 || look.distanceToSquared(destination.look) > .0003 || Math.abs(progress-destination.t) > .001) invalidate.current?.();
      else previous = 0;
    }

    invalidate.current = () => { if (!contextLost && !frame) frame = window.requestAnimationFrame(render); };
    function resize() {
      if (!host) return;
      const nextWidth = Math.max(1,host.clientWidth);
      const nextHeight = Math.max(1,host.clientHeight);
      if (width === nextWidth && height === nextHeight) return;
      width = nextWidth;
      height = nextHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,width < 600 ? 1.35 : 1.6));
      renderer.setSize(width,height,false);
      camera.aspect = width/height;
      camera.updateProjectionMatrix();
      snap = true;
      invalidate.current?.();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const onMotion = () => invalidate.current?.();
    const onLoss = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      renderer.domElement.hidden = true;
      onStatus("fallback");
    };
    const onRestore = () => {
      contextLost = false;
      renderer.domElement.hidden = false;
      snap = true;
      invalidate.current?.();
      onStatus("ready");
    };
    renderer.domElement.addEventListener("webglcontextlost",onLoss);
    renderer.domElement.addEventListener("webglcontextrestored",onRestore);
    motion.addEventListener("change",onMotion);
    resize();
    if (opening) snap = false;
    if (frame) window.cancelAnimationFrame(frame);
    render(performance.now());
    onStatus("ready");
    return () => {
      invalidate.current = null;
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change",onMotion);
      renderer.domElement.removeEventListener("webglcontextlost",onLoss);
      renderer.domElement.removeEventListener("webglcontextrestored",onRestore);
      const materials = new Set<T.Material>();
      scene.traverse((object) => {
        const mesh = object as T.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) mesh.material.forEach((m) => materials.add(m));
        else if (mesh.material) materials.add(mesh.material);
      });
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onStatus]);

  return <div ref={mount} className="world-mount" aria-hidden="true"/>;
}
