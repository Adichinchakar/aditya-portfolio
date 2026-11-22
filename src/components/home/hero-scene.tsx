"use client";

/**
 * Signature hero artifact — focus order, made visible.
 *
 * One interface panel, rendered as a real object: milled base, floating
 * cards, a primary action. A luminous ring walks the keyboard focus order
 * from element to element along its path, the way a screen-reader user
 * moves through a screen. It is the thing Aulys audits, drawn instead of
 * described. Cursor proximity lifts the surfaces apart; nothing here is
 * driven by scroll.
 */

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer, RoundedBox } from "@react-three/drei";

export type HeroSceneDrivers = {
    /** 1 = at rest (assembled) … 0 = pulled apart by cursor proximity. */
    target: { current: number };
    /** Normalized pointer, -1..1 on both axes. */
    pointer: { current: { x: number; y: number } };
};

const W = 3.2;
const H = 2.1;

/** Keyboard focus order — each stop is [x, z, width, depth, lift]. */
const STOPS: [number, number, number, number, number][] = [
    [-1.16, -0.36, 0.5, 0.17, 0.06],
    [-1.16, 0.02, 0.5, 0.17, 0.06],
    [0.28, -0.44, 1.62, 0.54, 0.14],
    [0.28, 0.2, 1.62, 0.54, 0.14],
    [-0.12, 0.78, 1.22, 0.26, 0.08],
    [1.0, 0.78, 0.68, 0.26, 0.1],
];

function useMaterials() {
    return useMemo(
        () => ({
            base: new THREE.MeshStandardMaterial({
                color: "#ffffff",
                metalness: 0.08,
                roughness: 0.42,
            }),
            recess: new THREE.MeshStandardMaterial({
                color: "#e9e9ec",
                metalness: 0.1,
                roughness: 0.6,
            }),
            card: new THREE.MeshStandardMaterial({
                color: "#fdfdfd",
                metalness: 0.06,
                roughness: 0.34,
            }),
            ink: new THREE.MeshStandardMaterial({
                color: "#18181b",
                metalness: 0.2,
                roughness: 0.45,
            }),
            muted: new THREE.MeshStandardMaterial({
                color: "#b4b4bb",
                metalness: 0.1,
                roughness: 0.65,
            }),
            accent: new THREE.MeshStandardMaterial({
                color: "#2563eb",
                metalness: 0.25,
                roughness: 0.35,
            }),
            focus: new THREE.MeshStandardMaterial({
                color: "#3b82f6",
                emissive: "#3b82f6",
                emissiveIntensity: 1.6,
                metalness: 0.1,
                roughness: 0.3,
            }),
            trail: new THREE.MeshStandardMaterial({
                color: "#93c5fd",
                emissive: "#3b82f6",
                emissiveIntensity: 0.5,
                transparent: true,
                opacity: 0.85,
                metalness: 0.1,
                roughness: 0.5,
            }),
        }),
        []
    );
}

/** Rounded slab. Every element on the panel is one of these. */
function Slab({
    w,
    d,
    x,
    z,
    y = 0,
    h = 0.035,
    material,
}: {
    w: number;
    d: number;
    x: number;
    z: number;
    y?: number;
    h?: number;
    material: THREE.Material;
}) {
    return (
        <RoundedBox
            args={[w, h, d]}
            radius={Math.min(0.02, d / 2.4, w / 2.4)}
            smoothness={3}
            material={material}
            position={[x, y + h / 2, z]}
        />
    );
}

/**
 * The dotted path connecting focus stops in order — one instanced draw call.
 * This is the tab order a keyboard user actually traverses.
 */
function FocusPath({ material }: { material: THREE.Material }) {
    const per = 7;
    const matrices = useMemo(() => {
        const dummy = new THREE.Object3D();
        const out: THREE.Matrix4[] = [];
        for (let i = 0; i < STOPS.length - 1; i++) {
            const [x1, z1, , , y1] = STOPS[i];
            const [x2, z2, , , y2] = STOPS[i + 1];
            for (let s = 1; s < per; s++) {
                const k = s / per;
                dummy.position.set(
                    x1 + (x2 - x1) * k,
                    y1 + (y2 - y1) * k + 0.075,
                    z1 + (z2 - z1) * k
                );
                const scale = 0.75 + Math.sin(k * Math.PI) * 0.5;
                dummy.scale.setScalar(scale);
                dummy.updateMatrix();
                out.push(dummy.matrix.clone());
            }
        }
        return out;
    }, []);

    return (
        <instancedMesh
            ref={(mesh) => {
                if (!mesh) return;
                matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
                mesh.instanceMatrix.needsUpdate = true;
            }}
            args={[undefined, undefined, matrices.length]}
            material={material}
        >
            <sphereGeometry args={[0.022, 8, 8]} />
        </instancedMesh>
    );
}

/** The travelling focus ring — four bars, resized per stop. */
function FocusRing({
    material,
    bars,
}: {
    material: THREE.Material;
    bars: React.RefObject<(THREE.Mesh | null)[]>;
}) {
    const t = 0.026;
    return (
        <group>
            {[0, 1].map((i) => (
                <mesh
                    key={`h${i}`}
                    ref={(m) => {
                        bars.current[i] = m;
                    }}
                    material={material}
                >
                    <boxGeometry args={[1, t, t]} />
                </mesh>
            ))}
            {[0, 1].map((i) => (
                <mesh
                    key={`v${i}`}
                    ref={(m) => {
                        bars.current[i + 2] = m;
                    }}
                    material={material}
                >
                    <boxGeometry args={[t, t, 1]} />
                </mesh>
            ))}
        </group>
    );
}

function Panel({ drivers }: { drivers: HeroSceneDrivers }) {
    const mats = useMaterials();
    const assembly = useRef<THREE.Group>(null);
    const cards = useRef<THREE.Group>(null);
    const chrome = useRef<THREE.Group>(null);
    const bars = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);

    // Smoothed state, mutated per frame — never touches React.
    const anim = useRef({
        t: 1,
        px: 0,
        py: 0,
        x: STOPS[0][0],
        z: STOPS[0][1],
        w: STOPS[0][2],
        d: STOPS[0][3],
        y: STOPS[0][4],
    });

    useFrame((state, delta) => {
        const a = anim.current;
        const time = state.clock.elapsedTime;
        const p = drivers.pointer.current;

        a.t += (drivers.target.current - a.t) * 0.06;
        a.px += (p.x - a.px) * 0.045;
        a.py += (p.y - a.py) * 0.045;

        const lift = 1 - a.t; // 0 = at rest, 1 = pulled apart

        // Focus ring walks the tab order on its own clock.
        const dwell = 1.15;
        const stop = STOPS[Math.floor(time / dwell) % STOPS.length];
        const ease = Math.min(1, delta * 7);
        a.x += (stop[0] - a.x) * ease;
        a.z += (stop[1] - a.z) * ease;
        a.w += (stop[2] - a.w) * ease;
        a.d += (stop[3] - a.d) * ease;
        a.y += (stop[4] - a.y) * ease;

        const [top, bottom, left, right] = bars.current;
        const ry = a.y + 0.085 + lift * 0.1;
        if (top) {
            top.position.set(a.x, ry, a.z - a.d / 2);
            top.scale.x = a.w;
        }
        if (bottom) {
            bottom.position.set(a.x, ry, a.z + a.d / 2);
            bottom.scale.x = a.w;
        }
        if (left) {
            left.position.set(a.x - a.w / 2, ry, a.z);
            left.scale.z = a.d;
        }
        if (right) {
            right.position.set(a.x + a.w / 2, ry, a.z);
            right.scale.z = a.d;
        }

        // Cursor proximity lifts the floating surfaces off the base.
        if (cards.current) cards.current.position.y = lift * 0.5 + Math.sin(time * 0.5) * 0.012;
        if (chrome.current) chrome.current.position.y = lift * 0.22;

        const g = assembly.current;
        if (!g) return;
        g.rotation.y = -0.34 + Math.sin(time * 0.2) * 0.07 + a.px * 0.14;
        g.rotation.x = 0.74 - a.py * 0.05 - lift * 0.07;
        g.position.y = -0.42 + Math.sin(time * 0.35) * 0.05;
        g.scale.setScalar(0.7);
    });

    return (
        <group ref={assembly} position={[2.52, 0.14, 0]}>
            {/* ——— Milled base panel ——— */}
            <RoundedBox args={[W, 0.1, H]} radius={0.05} smoothness={4} material={mats.base} />
            {/* recessed content well */}
            <Slab w={W - 0.24} d={H - 0.24} x={0} z={0} y={0.045} h={0.012} material={mats.recess} />

            {/* ——— Chrome: header + sidebar ——— */}
            <group ref={chrome}>
                <Slab w={W - 0.34} d={0.26} x={0} z={-H / 2 + 0.28} y={0.056} h={0.03} material={mats.card} />
                <Slab w={0.44} d={0.062} x={-W / 2 + 0.48} z={-H / 2 + 0.28} y={0.086} h={0.03} material={mats.ink} />
                {[0, 1].map((i) => (
                    <Slab
                        key={i}
                        w={0.16}
                        d={0.05}
                        x={W / 2 - 0.42 + i * 0.22}
                        z={-H / 2 + 0.28}
                        y={0.086}
                        h={0.028}
                        material={mats.muted}
                    />
                ))}
                <Slab w={0.62} d={1.42} x={-1.16} z={0.14} y={0.056} h={0.026} material={mats.card} />
                {STOPS.slice(0, 2).map(([x, z, w, d], i) => (
                    <Slab
                        key={`nav${i}`}
                        w={w - 0.1}
                        d={d - 0.06}
                        x={x}
                        z={z}
                        y={0.082}
                        h={0.03}
                        material={i === 0 ? mats.accent : mats.muted}
                    />
                ))}
                <Slab w={0.34} d={0.05} x={-1.16} z={0.4} y={0.082} h={0.026} material={mats.muted} />
                <Slab w={0.34} d={0.05} x={-1.16} z={0.62} y={0.082} h={0.026} material={mats.muted} />
            </group>

            {/* ——— Floating content ——— */}
            <group ref={cards}>
                {STOPS.slice(2, 4).map(([x, z, w, d], i) => (
                    <group key={`card${i}`}>
                        <Slab w={w - 0.1} d={d - 0.06} x={x} z={z} y={0.12} h={0.05} material={mats.card} />
                        <Slab w={0.7} d={0.055} x={x - 0.36} z={z - 0.13} y={0.17} h={0.03} material={mats.ink} />
                        <Slab w={1.14} d={0.04} x={x - 0.14} z={z + 0.02} y={0.17} h={0.03} material={mats.muted} />
                        <Slab w={0.8} d={0.04} x={x - 0.31} z={z + 0.14} y={0.17} h={0.03} material={mats.muted} />
                    </group>
                ))}
                {/* input field */}
                <Slab w={1.12} d={0.22} x={-0.12} z={0.78} y={0.1} h={0.038} material={mats.recess} />
                <Slab w={0.5} d={0.04} x={-0.42} z={0.78} y={0.138} h={0.028} material={mats.muted} />
                {/* primary action */}
                <Slab w={0.58} d={0.22} x={1.0} z={0.78} y={0.1} h={0.05} material={mats.accent} />
            </group>

            {/* ——— Focus order ——— */}
            <FocusPath material={mats.trail} />
            <FocusRing material={mats.focus} bars={bars} />
        </group>
    );
}

export function HeroScene({
    drivers,
    active,
}: {
    drivers: HeroSceneDrivers;
    active: boolean;
}) {
    return (
        <Canvas
            frameloop={active ? "always" : "never"}
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 7], fov: 38 }}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            style={{ pointerEvents: "none" }}
        >
            {/* Procedural studio — baked once, no HDR download. */}
            <Environment resolution={256} frames={1}>
                <Lightformer intensity={4} position={[0, 4, 3]} scale={[10, 4, 1]} />
                <Lightformer intensity={2} position={[-5, 0, 3]} scale={[2, 8, 1]} />
                <Lightformer intensity={2.6} position={[5, 2, -3]} rotation-y={Math.PI / 2} scale={[3, 8, 1]} />
            </Environment>
            <ambientLight intensity={0.45} />
            <directionalLight position={[4, 6, 6]} intensity={1.15} castShadow={false} />
            <Panel drivers={drivers} />
            <AdaptiveDpr pixelated />
        </Canvas>
    );
}
