import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { resolveAssetUrl } from "../../../content";
import { brandTokens } from "../../../theme";

export type OpeningStage =
  | "landing"
  | "envelope-entering"
  | "sealed"
  | "opening"
  | "card-revealed"
  | "reel-revealed";

export interface EnvelopeSceneProps {
  stage: OpeningStage;
  isHovered: boolean;
  isMobile: boolean;
  onActivate: () => void;
  onHoverChange: (hovered: boolean) => void;
}

function createLinenPaperTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const idx = (y * size + x) * 4;
        const weave = (x % 4 === 0 ? 6 : 0) + (y % 4 === 0 ? 6 : 0);
        const fiber = Math.floor(Math.random() * 18);
        const val = 114 + weave + fiber;
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 3);
  return texture;
}

const EnvelopeAssembly: React.FC<EnvelopeSceneProps> = ({
  stage,
  isHovered,
  isMobile,
  onActivate,
  onHoverChange,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const flapGroupRef = useRef<THREE.Group>(null);
  const cardGroupRef = useRef<THREE.Group>(null);
  const sealGroupRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);

  const [cardTexture, setCardTexture] = React.useState<THREE.Texture | null>(
    null,
  );

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    const url = resolveAssetUrl(
      "/images/rahul-ankita-invitation-envelope-card.webp",
    );
    loader.load(url, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      setCardTexture(tex);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      cardTexture?.dispose();
    };
  }, [cardTexture]);
  const isOpen =
    stage === "opening" ||
    stage === "card-revealed" ||
    stage === "reel-revealed";
  const paperBump = useMemo(() => createLinenPaperTexture(), []);

  const geometries = useMemo(() => {
    // European atelier envelope proportions
    const w = 3.45;
    const h = 2.34;
    const hw = w / 2;
    const hh = h / 2;

    // 1. Deep pointed V-flap reaching ~62% down the envelope face
    const topFlapShape = new THREE.Shape();
    topFlapShape.moveTo(-hw, 0);
    topFlapShape.lineTo(hw, 0);
    topFlapShape.lineTo(0.22, -1.36);
    topFlapShape.quadraticCurveTo(0, -1.48, -0.22, -1.36);
    topFlapShape.closePath();
    const topFlap = new THREE.ExtrudeGeometry(topFlapShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
    });

    // 2. Metallic champagne-gold inner liner on flap underside
    const linerShape = new THREE.Shape();
    linerShape.moveTo(-hw + 0.09, -0.02);
    linerShape.lineTo(hw - 0.09, -0.02);
    linerShape.lineTo(0.16, -1.26);
    linerShape.quadraticCurveTo(0, -1.36, -0.16, -1.26);
    linerShape.closePath();
    const topLiner = new THREE.ShapeGeometry(linerShape);

    // 3. Bottom pocket flap
    const bottomFlapShape = new THREE.Shape();
    bottomFlapShape.moveTo(-hw, -hh);
    bottomFlapShape.lineTo(hw, -hh);
    bottomFlapShape.lineTo(0.28, 0.14);
    bottomFlapShape.quadraticCurveTo(0, 0.24, -0.28, 0.14);
    bottomFlapShape.closePath();
    const bottomFlap = new THREE.ExtrudeGeometry(bottomFlapShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });

    // 4. Left & right envelope folds
    const leftFoldShape = new THREE.Shape();
    leftFoldShape.moveTo(-hw, -hh);
    leftFoldShape.lineTo(-hw, hh);
    leftFoldShape.lineTo(-0.2, 0.02);
    leftFoldShape.closePath();
    const leftFold = new THREE.ExtrudeGeometry(leftFoldShape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 1,
    });

    const rightFoldShape = new THREE.Shape();
    rightFoldShape.moveTo(hw, -hh);
    rightFoldShape.lineTo(hw, hh);
    rightFoldShape.lineTo(0.2, 0.02);
    rightFoldShape.closePath();
    const rightFold = new THREE.ExtrudeGeometry(rightFoldShape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 1,
    });

    // 5. Organic 14-lobe sculpted wax seal pool
    const sealShape = new THREE.Shape();
    const lobes = 14;
    const baseR = 0.28;
    for (let i = 0; i <= 72; i += 1) {
      const a = (i / 72) * Math.PI * 2;
      const r =
        baseR +
        Math.sin(a * lobes) * 0.012 +
        Math.cos(a * 5) * 0.009 +
        Math.sin(a * 3) * 0.006;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) sealShape.moveTo(x, y);
      else sealShape.lineTo(x, y);
    }
    sealShape.closePath();
    const waxSeal = new THREE.ExtrudeGeometry(sealShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
    });

    return { topFlap, topLiner, bottomFlap, leftFold, rightFold, waxSeal };
  }, []);

  useEffect(() => {
    return () => {
      paperBump.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries, paperBump]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const targetCamZ =
      stage === "card-revealed" ? 5.05 : stage === "opening" ? 4.95 : 5.15;
    const targetCamY = stage === "card-revealed" ? 0.52 : 0.14;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      dt * 3,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      dt * 3,
    );
    state.camera.lookAt(0, stage === "card-revealed" ? 0.45 : 0.02, 0);

    if (rootGroupRef.current) {
      const isEntering = stage === "envelope-entering";
      const targetRotY = isEntering
        ? -0.22
        : stage === "sealed"
          ? isHovered
            ? 0.1
            : -0.06 + Math.sin(t * 0.45) * 0.025
          : 0;
      const targetRotX = isEntering
        ? 0.12
        : stage === "sealed"
          ? isHovered
            ? -0.06
            : -0.11 + Math.cos(t * 0.35) * 0.012
          : -0.04;
      const targetY =
        stage === "card-revealed"
          ? -0.42
          : stage === "opening"
            ? -0.22
            : isEntering
              ? -0.15
              : Math.sin(t * 0.85) * 0.028;
      const targetZ = isEntering ? -0.35 : 0;

      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        dt * 3.8,
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        dt * 3.8,
      );
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        targetY,
        dt * 3.5,
      );
      rootGroupRef.current.position.z = THREE.MathUtils.lerp(
        rootGroupRef.current.position.z,
        targetZ,
        dt * 3.5,
      );
    }

    if (flapGroupRef.current) {
      const targetFlapRot = isOpen ? -Math.PI * 0.94 : 0;
      flapGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        flapGroupRef.current.rotation.x,
        targetFlapRot,
        dt * 4.2,
      );
    }

    if (cardGroupRef.current) {
      const targetCardY =
        stage === "card-revealed" || stage === "reel-revealed"
          ? 1.48
          : stage === "opening"
            ? 0.52
            : 0.0;
      const targetCardZ =
        stage === "card-revealed" || stage === "reel-revealed"
          ? 0.22
          : stage === "opening"
            ? 0.08
            : 0.0;
      cardGroupRef.current.position.y = THREE.MathUtils.lerp(
        cardGroupRef.current.position.y,
        targetCardY,
        dt * 3.6,
      );
      cardGroupRef.current.position.z = THREE.MathUtils.lerp(
        cardGroupRef.current.position.z,
        targetCardZ,
        dt * 3.6,
      );
    }

    if (sealGroupRef.current) {
      const targetScale = isOpen ? 0.01 : isHovered ? 1.07 : 1;
      const targetZ = isOpen ? 0.36 : 0.095;
      const nextScale = THREE.MathUtils.lerp(
        sealGroupRef.current.scale.x,
        targetScale,
        dt * 6,
      );
      sealGroupRef.current.scale.setScalar(nextScale);
      sealGroupRef.current.position.z = THREE.MathUtils.lerp(
        sealGroupRef.current.position.z,
        targetZ,
        dt * 5,
      );
      sealGroupRef.current.visible = nextScale > 0.04;
    }

    if (ribbonRef.current) {
      const targetOpacity = isOpen ? 0 : 1;
      const mat = ribbonRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, dt * 5);
      ribbonRef.current.visible = mat.opacity > 0.03;
    }
  });

  const scale = isMobile ? 0.86 : 1.04;

  return (
    <>
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#fff8ec"
          scale={[6, 4, 1]}
          position={[2.5, 4, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#ebd8b8"
          scale={[5, 3, 1]}
          position={[-4, 1, 3]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.72} color="#fff9ef" />
      <directionalLight
        position={[3.4, 5.2, 4.4]}
        intensity={1.35}
        color="#fff4e2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3.0, 1.4, 2.8]} intensity={0.5} color="#e8d9bc" />

      <group
        ref={rootGroupRef}
        position={[0, -2.1, -1.1]}
        rotation={[0.24, -0.32, 0.04]}
        scale={scale}
        onClick={(e) => {
          e.stopPropagation();
          if (stage === "sealed") {
            onActivate();
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(true);
          document.body.style.cursor =
            stage === "sealed" ? "pointer" : "default";
        }}
        onPointerOut={() => {
          onHoverChange(false);
          document.body.style.cursor = "default";
        }}
      >
        {/* Envelope Back Base */}
        <mesh position={[0, 0, -0.058]} receiveShadow castShadow>
          <boxGeometry args={[3.46, 2.36, 0.034]} />
          <meshStandardMaterial
            color="#F5EFE4"
            roughness={0.88}
            metalness={0.02}
            bumpMap={paperBump}
            bumpScale={0.005}
          />
        </mesh>

        {/* Gold Inner Pocket Liner */}
        <mesh position={[0, 0, -0.034]}>
          <planeGeometry args={[3.28, 2.18]} />
          <meshStandardMaterial
            color="#D9BA82"
            roughness={0.32}
            metalness={0.74}
          />
        </mesh>

        {/* Emerging Invitation Card with Actual 4:5 Portrait Photograph */}
        <group ref={cardGroupRef} position={[0, 0, 0]}>
          {/* Cotton-white stationery card backing */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.78, 2.195, 0.024]} />
            <meshStandardMaterial
              color={brandTokens.white}
              roughness={0.74}
              metalness={0.02}
              bumpMap={paperBump}
              bumpScale={0.003}
            />
          </mesh>
          {/* Subtle gold hairline border */}
          <mesh position={[0, 0, 0.013]}>
            <boxGeometry args={[1.7, 2.115, 0.003]} />
            <meshStandardMaterial
              color={brandTokens.gold}
              roughness={0.28}
              metalness={0.82}
            />
          </mesh>
          {/* Exact 4:5 (1536x1920) invitation image plane */}
          <mesh position={[0, 0, 0.022]} renderOrder={2}>
            <planeGeometry args={[1.66, 2.075]} />
            <meshBasicMaterial
              key={cardTexture ? "photo-loaded" : "photo-pending"}
              map={cardTexture ?? undefined}
              color={cardTexture ? "#ffffff" : brandTokens.warmIvory}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Left & Right Side Folds */}
        <mesh
          geometry={geometries.leftFold}
          position={[0, 0, 0.022]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#FAF6EE"
            roughness={0.85}
            metalness={0.02}
            bumpMap={paperBump}
            bumpScale={0.005}
          />
        </mesh>
        <mesh
          geometry={geometries.rightFold}
          position={[0, 0, 0.022]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#FAF6EE"
            roughness={0.85}
            metalness={0.02}
            bumpMap={paperBump}
            bumpScale={0.005}
          />
        </mesh>

        {/* Bottom Folded Pocket */}
        <mesh
          geometry={geometries.bottomFlap}
          position={[0, 0, 0.04]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#FBF8F2"
            roughness={0.84}
            metalness={0.02}
            bumpMap={paperBump}
            bumpScale={0.005}
          />
        </mesh>

        {/* Hinged Deep V-Flap with Champagne-Gold Inner Liner */}
        <group ref={flapGroupRef} position={[0, 1.17, 0.058]}>
          <mesh geometry={geometries.topFlap} castShadow>
            <meshStandardMaterial
              color="#F9F4EB"
              roughness={0.84}
              metalness={0.02}
              bumpMap={paperBump}
              bumpScale={0.005}
            />
          </mesh>
          <mesh
            geometry={geometries.topLiner}
            position={[0, 0, -0.002]}
            rotation={[0, Math.PI, 0]}
          >
            <meshStandardMaterial
              color="#D9BA82"
              roughness={0.3}
              metalness={0.76}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* Horizontal Silk Ribbon Band tucked under Wax Seal */}
        <mesh ref={ribbonRef} position={[0, -0.18, 0.072]} castShadow>
          <boxGeometry args={[3.5, 0.16, 0.012]} />
          <meshPhysicalMaterial
            color="#D7C3A3"
            roughness={0.44}
            metalness={0.08}
            sheen={0.65}
            sheenColor="#FFF8EE"
            transparent
            opacity={1}
          />
        </mesh>

        {/* Sculpted Antique-Gold Wax Seal */}
        <group ref={sealGroupRef} position={[0, -0.18, 0.095]}>
          <mesh geometry={geometries.waxSeal} castShadow>
            <meshPhysicalMaterial
              color={brandTokens.gold}
              roughness={0.25}
              metalness={0.74}
              clearcoat={0.55}
              clearcoatRoughness={0.18}
            />
          </mesh>
          <mesh position={[0, 0, 0.046]}>
            <torusGeometry args={[0.185, 0.014, 16, 48]} />
            <meshStandardMaterial
              color={brandTokens.goldLight}
              roughness={0.2}
              metalness={0.88}
            />
          </mesh>
          <mesh position={[0, 0, 0.046]}>
            <torusGeometry args={[0.12, 0.007, 12, 36]} />
            <meshStandardMaterial
              color={brandTokens.goldLight}
              roughness={0.22}
              metalness={0.86}
            />
          </mesh>
          <mesh position={[0, 0, 0.046]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.12, 0.012, 0.012]} />
            <meshStandardMaterial
              color={brandTokens.goldLight}
              roughness={0.22}
              metalness={0.88}
            />
          </mesh>
          <mesh position={[0, 0, 0.046]} rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.12, 0.012, 0.012]} />
            <meshStandardMaterial
              color={brandTokens.goldLight}
              roughness={0.22}
              metalness={0.88}
            />
          </mesh>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.62, 0]}
        opacity={0.28}
        scale={7.2}
        blur={2.2}
        far={3.2}
        color="#29251F"
      />
    </>
  );
};

export const EnvelopeScene: React.FC<EnvelopeSceneProps> = (props) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.14, 5.15], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <EnvelopeAssembly {...props} />
    </Canvas>
  );
};

export default EnvelopeScene;
