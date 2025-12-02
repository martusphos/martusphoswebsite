import { useState, useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import "./styles/Brain.css";

// --- Types ---
type BrainRegionData = {
  id: string;
  name: string;
  color: string;
  description: string;
  conceptTitle: string;
  conceptDesc: string;
  tags: string[];
};

// --- Data: Brain Regions & Content ---
// Mapping mesh names from BrainUVs.obj to our content
const brainRegions: Record<string, BrainRegionData> = {
  analytic: {
    id: "analytic",
    name: "Strategic Leadership",
    color: "#4CC9F0", // Neon Blue
    description:
      "The capacity to guide oneself and others towards a shared vision.",
    conceptTitle: "Visionary Thinking",
    conceptDesc:
      "Leadership isn't just about authority; it's about foresight. We cultivate the ability to anticipate challenges, plan strategically, and inspire action in others.",
    tags: ["Leadership", "Strategy", "Vision"],
  },
  process: {
    id: "process",
    name: "Habit Architecture",
    color: "#7209B7", // Deep Purple
    description:
      "The structural foundation of daily routines that drive success.",
    conceptTitle: "Systems Over Goals",
    conceptDesc:
      "We focus on building sustainable systems. By engineering your daily habits, you create an automatic pathway to achieving your goals without relying solely on willpower.",
    tags: ["Habits", "Discipline", "Routine"],
  },
  episodic: {
    id: "episodic",
    name: "Passion Discovery",
    color: "#F72585", // Neon Pink
    description:
      "Uncovering the deep-seated interests that fuel intrinsic motivation.",
    conceptTitle: "The Spark of Purpose",
    conceptDesc:
      "Passion is energy. We help you identify what excites you and translate that energy into a viable career path or life mission.",
    tags: ["Passion", "Purpose", "Energy"],
  },
  semantic: {
    id: "semantic",
    name: "Skill Acquisition",
    color: "#4361EE", // Royal Blue
    description:
      "The continuous process of learning and mastering new capabilities.",
    conceptTitle: "Marketable Mastery",
    conceptDesc:
      "In a rapidly changing world, the ability to learn is the ultimate currency. We emphasize deep work and the acquisition of high-value skills.",
    tags: ["Learning", "Skills", "Growth"],
  },
  cerebellum: {
    id: "cerebellum",
    name: "Community & Connection",
    color: "#FF9F1C", // Orange
    description:
      "The balance and coordination found in shared human experiences.",
    conceptTitle: "Collective Growth",
    conceptDesc:
      "No one succeeds alone. We foster a supportive network where knowledge is shared, and members uplift one another through accountability.",
    tags: ["Community", "Network", "Support"],
  },
  affective: {
    id: "affective",
    name: "Emotional Resilience",
    color: "#06D6A0", // Teal
    description:
      "The ability to understand, use, and manage your own emotions.",
    conceptTitle: "Inner Strength",
    conceptDesc:
      "True success requires emotional stability. We train the mind to remain calm under pressure, turning obstacles into opportunities for growth.",
    tags: ["EQ", "Resilience", "Mindset"],
  },
  brainstem: {
    id: "brainstem",
    name: "Core Values",
    color: "#E0E1DD", // Platinum
    description: "The fundamental beliefs that sustain all other growth.",
    conceptTitle: "Foundational Integrity",
    conceptDesc:
      "Your values are your anchor. We ensure that every step forward is aligned with your authentic self and ethical principles.",
    tags: ["Values", "Integrity", "Ethics"],
  },
};

// --- Component: The Brain Model (Loaded OBJ) ---
const BrainModel = ({
  setHoveredRegion,
  isMobile,
}: {
  setHoveredRegion: (data: BrainRegionData | null) => void;
  isMobile: boolean;
}) => {
  const obj = useLoader(OBJLoader, "/models/BrainUVs.obj");
  const groupRef = useRef<THREE.Group>(null);
  const [scale, setScale] = useState(0.035);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setScale(0.025);
      } else if (window.innerWidth < 1366) {
        setScale(0.03);
      } else {
        setScale(0.035);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Process the loaded OBJ
  useMemo(() => {
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const lowerName = child.name.toLowerCase();
        let regionKey = null;

        // Find matching region key
        Object.keys(brainRegions).forEach((key) => {
          if (lowerName.includes(key)) {
            regionKey = key;
          }
        });

        if (regionKey) {
          const data = brainRegions[regionKey];

          // Optimize material for mobile
          if (isMobile) {
            child.material = new THREE.MeshStandardMaterial({
              color: data.color,
              roughness: 0.4,
              metalness: 0.1,
              transparent: true,
              opacity: 0.85,
              side: THREE.DoubleSide,
            });
          } else {
            // High quality material for desktop
            child.material = new THREE.MeshPhysicalMaterial({
              color: data.color,
              roughness: 0.4,
              metalness: 0.1,
              transmission: 0.1,
              thickness: 0.5,
              clearcoat: 0.8,
              clearcoatRoughness: 0.2,
              transparent: true,
              opacity: 0.85,
              side: THREE.DoubleSide,
            });
          }

          // Store data on mesh for easy access
          child.userData = {
            regionData: data,
            originalColor: new THREE.Color(data.color),
          };
        } else {
          // Fallback for unmapped parts (like 'bridge')
          child.material = new THREE.MeshStandardMaterial({
            color: "#333",
            transparent: true,
            opacity: 0.3,
            wireframe: true,
          });
        }
      }
    });
  }, [obj, isMobile]); // Re-run if isMobile changes

  useFrame(() => {
    // Animation logic if needed
  });

  return (
    <group
      ref={groupRef}
      scale={[scale, scale, scale]}
      rotation={[0, -Math.PI / 2, 0]} // Adjust initial rotation
      onPointerOver={(e) => {
        e.stopPropagation();
        const mesh = e.object as THREE.Mesh;
        if (mesh.userData && mesh.userData.regionData) {
          setHoveredRegion(mesh.userData.regionData);
          document.body.style.cursor = "pointer";

          // Highlight effect
          const material = mesh.material as
            | THREE.MeshStandardMaterial
            | THREE.MeshPhysicalMaterial;
          material.emissive.set(mesh.userData.regionData.color);
          material.emissiveIntensity = 0.4;
          material.color.setHex(0xffffff); // Flash white slightly
        }
      }}
      onPointerOut={(e) => {
        const mesh = e.object as THREE.Mesh;
        if (mesh.userData && mesh.userData.regionData) {
          setHoveredRegion(null);
          document.body.style.cursor = "auto";

          // Reset effect
          const material = mesh.material as
            | THREE.MeshStandardMaterial
            | THREE.MeshPhysicalMaterial;
          material.emissive.setHex(0x000000);
          material.emissiveIntensity = 0;
          material.color.copy(mesh.userData.originalColor);
        }
      }}
    >
      <primitive object={obj} />
      <BrainParticles isMobile={isMobile} />
    </group>
  );
};

// --- Component: Particles System (Sparkles) ---
const BrainParticles = ({ isMobile }: { isMobile: boolean }) => {
  const count = isMobile ? 80 : 200; // Reduce particles on mobile
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Random points inside a sphere volume roughly matching brain size
      const r = 60 * Math.cbrt(Math.random()); // Reduced radius to match smaller brain
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  const texture = useLoader(THREE.TextureLoader, "/textures/spark1.png");

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 2.5 : 1.5} // Make them slightly larger on mobile to compensate for fewer count
        map={texture}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        color="#c2a4ff"
      />
    </points>
  );
};

// --- Main Component: Brain Scene ---
const Brain = () => {
  const [hoveredRegion, setHoveredRegion] = useState<BrainRegionData | null>(
    null
  );
  const [autoRotate, setAutoRotate] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Pause rotation when hovering
  useEffect(() => {
    setAutoRotate(!hoveredRegion);
  }, [hoveredRegion]);

  return (
    <div className="brain-section" id="brain-visual">
      {/* Overlay UI */}
      <div className="brain-overlay-title">
        <h2>
          MARTUS <span>PHOS</span>
        </h2>
        <p>
          Explore the core pillars of our philosophy: from habit formation to
          leadership.
        </p>
      </div>

      {/* Popup Card */}
      <div className={`brain-popup ${hoveredRegion ? "active" : ""}`}>
        {hoveredRegion && (
          <>
            <div className="popup-header">
              <h3 className="popup-title">{hoveredRegion.name}</h3>
              <p className="popup-desc">{hoveredRegion.description}</p>
            </div>
            <div className="popup-program">
              <span className="program-label">Core Principle</span>
              <h4 className="program-title">{hoveredRegion.conceptTitle}</h4>
              <p className="program-desc">{hoveredRegion.conceptDesc}</p>
            </div>
            <div className="popup-tags">
              {hoveredRegion.tags.map((tag, i) => (
                <span key={i} className="popup-tag">
                  {tag}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* 3D Scene */}
      <Canvas
        camera={{ position: [0, 0, 12], fov: 45 }} // Adjusted camera distance for larger model
        dpr={isMobile ? [1, 1.5] : [1, 2]} // Cap DPR on mobile
        gl={{
          antialias: !isMobile, // Disable antialias on mobile
          toneMapping: THREE.ACESFilmicToneMapping,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#0b080c"]} />
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <spotLight
          position={[50, 50, 50]}
          angle={0.15}
          penumbra={1}
          intensity={1}
          castShadow={!isMobile} // Disable shadows on mobile
        />
        <pointLight
          position={[-50, -50, -50]}
          intensity={0.5}
          color="#c2a4ff"
        />
        {/* Environment */}
        <Stars
          radius={200}
          depth={50}
          count={isMobile ? 1000 : 5000} // Reduce stars on mobile
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        {!isMobile && <Environment preset="city" />}{" "}
        {/* Environment maps can be heavy */}
        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={8}
          maxDistance={20}
          autoRotate={autoRotate}
          autoRotateSpeed={1}
        />
        {/* The Brain */}
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <React.Suspense fallback={null}>
            <BrainModel
              setHoveredRegion={setHoveredRegion}
              isMobile={isMobile}
            />
          </React.Suspense>
        </Float>
      </Canvas>
    </div>
  );
};

import React from "react";
export default Brain;
