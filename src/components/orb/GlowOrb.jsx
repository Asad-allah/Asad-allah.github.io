// Glowing sphere orb. Original shader written for this site (no third-party code).
// States: null (idle) | "thinking" | "listening" | "talking".
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragmentShader = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;     // flow clock (already speed-scaled)
uniform float uEnergy;   // 0..1 brightness / activity
uniform float uPulse;    // 0..1 fast pulse (talking)
uniform float uThink;    // 0..1 swirling band
uniform vec2 uLook;      // -1..1 direction of the pointer from the orb (y up)
uniform float uTap;      // 0..1 tap flash, decays
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;
uniform vec3 uWarm;

float hash(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i+vec3(0,0,0)),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x), f.y), f.z);
}
float fbm(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.02+vec3(1.7,9.2,3.1); a*=0.5; } return s; }

void main(){
  vec2 p = (vUv*2.0-1.0);
  float R = 0.64 + 0.045*uPulse*uEnergy + 0.05*uTap;   // sphere radius; the rest is glow room, it swells with activity
  float r = length(p)/R;
  float aa = 1.5/ (R*120.0);

  // outer glow (blue, with a little warm yellow near the sphere)
  float g = exp(-max(r-1.0,0.0)*4.2) * (1.0 - smoothstep(1.05, 1.52, r));
  vec3 glowCol = mix(uMid, uWarm, 0.22*exp(-max(r-1.0,0.0)*6.0));
  float glowA = g*(0.35+0.55*uEnergy) * step(1.0, r + 0.0001);
  float inside = 1.0 - smoothstep(1.0-aa, 1.0+aa, r);

  // sphere surface
  vec2 q = p/R;
  float z = sqrt(max(1.0 - dot(q,q), 0.0));
  vec3 n = normalize(vec3(q, z));

  // flowing inner light: domain-warped noise on the sphere, drifting over time
  float t = uTime;
  vec3 s = n*1.55 + vec3(uLook*0.35, 0.0);
  float w1 = fbm(s + vec3(0.0, t*0.18, t*0.07));
  float w2 = fbm(s*1.7 + w1*1.9 + vec3(t*0.11, -t*0.15, 0.0));
  float flow = smoothstep(0.25, 0.85, w2);

  // thinking: a bright band rotating around the sphere
  float ang = atan(n.y, n.x);
  float band = pow(max(0.0, cos(ang*1.0 - t*1.6 + n.z*1.2)), 6.0) * uThink;

  vec3 col = mix(uDeep, uMid, smoothstep(-0.1, 0.5, w2 + 0.2*uEnergy));
  col = mix(col, uLight, clamp(flow*(0.7+0.5*uEnergy) + band*0.9, 0.0, 1.0));
  col += vec3(0.55,0.75,1.0) * pow(flow, 3.0) * 0.25;

  // depth: soft diffuse from upper-left, darker lower-right
  vec3 L = normalize(vec3(-0.45 + uLook.x*1.1, 0.55 + uLook.y*1.1, 0.75));
  float diff = dot(n, L)*0.5+0.5;
  col *= 0.68 + 0.55*diff;

  // inner glow near the rim (fresnel) plus a faint warm edge
  float fres = pow(1.0 - z, 2.2);
  col += uLight * fres * (0.55+0.5*uEnergy + 0.3*uPulse);
  col += uWarm * pow(1.0 - z, 5.0) * 0.18;

  // soft specular highlight
  vec3 H = normalize(L + vec3(0.0,0.0,1.0));
  float spec = pow(max(dot(n,H),0.0), 55.0);
  col += mix(uLight, uWarm, 0.5) * spec * 0.55;

  // core brightness breathes with energy
  col += uLight * 0.12 * uEnergy * (1.0 - r*r) * (0.6 + 0.4*uPulse);

  col += uLight * uTap * 0.55 * (1.0 - r*r);
  vec3 outc = mix(glowCol, col, inside);
  float alpha = max(glowA, inside);
  gl_FragColor = vec4(outc*alpha, alpha);
}
`;

const TARGET = {
  idle: { speed: 0.5, energy: 0.2, think: 0 },
  thinking: { speed: 3.0, energy: 0.6, think: 1 },
  listening: { speed: 0.9, energy: 0.5, think: 0 },
  talking: { speed: 1.6, energy: 0.95, think: 0 },
};

function Sphere({ agentState, input }) {
  const ref = useRef();
  const matRef = useRef();
  const st = useRef({ speed: 0.55, energy: 0.25, think: 0, clock: 0 });
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 }, uEnergy: { value: 0.25 }, uPulse: { value: 0 }, uThink: { value: 0 }, uLook: { value: new THREE.Vector2(0, 0) }, uTap: { value: 0 },
      uDeep: { value: new THREE.Color("#03050B") },
      uMid: { value: new THREE.Color("#172036") },
      uLight: { value: new THREE.Color("#7C8DB8") },
      uWarm: { value: new THREE.Color("#2F5BE0") },
    }),
    []
  );
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const tg = TARGET[agentState || "idle"];
    const s = st.current, k = 1 - Math.exp(-d * 3);
    s.speed += (tg.speed - s.speed) * k;
    s.energy += (tg.energy - s.energy) * k;
    s.think += (tg.think - s.think) * k;
    s.clock += d * s.speed;
    const now = performance.now() / 1000;
    let pulse = 0.5 + 0.5 * Math.sin(now * 2.1);                        // listening: slow breathing
    if (agentState === "talking") pulse = 0.5 + 0.5 * Math.sin(now * 7.3) * (0.6 + 0.4 * Math.sin(now * 2.9 + 1)); // speech-like
    if (!agentState) pulse = 0.35 + 0.15 * Math.sin(now * 0.9);
    const u = matRef.current && matRef.current.uniforms;
    if (!u) return;
    u.uTime.value = s.clock;
    u.uEnergy.value = s.energy + (agentState === "talking" ? 0.15 * pulse : 0.08 * pulse);
    u.uPulse.value += (pulse - u.uPulse.value) * Math.min(1, d * 10);
    u.uThink.value = s.think;
    const inp = input && input.current;
    if (inp) {
      u.uLook.value.x += (inp.lookX - u.uLook.value.x) * Math.min(1, d * 8);
      u.uLook.value.y += (inp.lookY - u.uLook.value.y) * Math.min(1, d * 8);
      inp.tap = Math.max(0, inp.tap - d * 1.4); // eslint-disable-line react-hooks/immutability
      u.uTap.value = inp.tap;
    }
  });
  return (
    <mesh ref={ref} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={matRef} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} blending={THREE.NoBlending} depthTest={false} depthWrite={false} />
    </mesh>
  );
}

export function GlowOrb({ agentState = null, input, className = "" }) {
  return (
    <div className={className} style={{ width: "100%", height: "100%" }}>
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true, premultipliedAlpha: true }} frameloop="always" style={{ background: "transparent" }}>
        <Sphere agentState={agentState} input={input} />
      </Canvas>
    </div>
  );
}
