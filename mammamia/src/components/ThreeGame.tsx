import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// ============================================================================
// GAME SHAPES & CONSTANTS
// ============================================================================
export interface ShapeBlock {
  x: number;
  y: number;
}

export interface ShapeData {
  name: string;
  color: number;
  blocks: ShapeBlock[];
}

export const SHAPES: ShapeData[] = [
  { name: 'I', color: 0x8A3324, blocks: [{x: -1, y: 0}, {x: 0, y: 0}, {x: 1, y: 0}, {x: 2, y: 0}] },
  { name: 'L', color: 0x7a2e20, blocks: [{x: -1, y: 0}, {x: 0, y: 0}, {x: 1, y: 0}, {x: 1, y: 1}] },
  { name: 'T', color: 0x6d2519, blocks: [{x: -1, y: 0}, {x: 0, y: 0}, {x: 1, y: 0}, {x: 0, y: 1}] },
  { name: '_', color: 0x9c3a29, blocks: [{x: -1, y: 0}, {x: 0, y: 0}, {x: 1, y: 0}] },
  { name: 'F', color: 0x5c2318, blocks: [{x: -1, y: 0}, {x: 0, y: 0}, {x: 0, y: 1}, {x: 1, y: 1}, {x: -1, y: -1}] },
];

export const CELL_SIZE = 1.2;
export const COLS = 12;
export const ROWS = 40;
export const START_X = -(COLS * CELL_SIZE) / 2 + (CELL_SIZE / 2);

// ============================================================================
// 3D GAME STATE & LOGIC (PURE THREE.JS)
// ============================================================================
export interface StackingGameProps {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  gameState: 'idle' | 'playing' | 'gameover' | 'toppling';
  setGameState: React.Dispatch<React.SetStateAction<'idle' | 'playing' | 'gameover' | 'toppling'>>;
  integrity: number;
  setIntegrity: React.Dispatch<React.SetStateAction<number>>;
  balance: number; 
  setBalance: React.Dispatch<React.SetStateAction<number>>;
  failureReason: string;
  setFailureReason: React.Dispatch<React.SetStateAction<string>>;
}

export default function ThreeGame({
  score,
  setScore,
  gameState,
  setGameState,
  integrity,
  setIntegrity,
  balance,
  setBalance,
  setFailureReason
}: StackingGameProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ gameState, score, integrity, balance });

  useEffect(() => {
    stateRef.current = { gameState, score, integrity, balance };
  }, [gameState, score, integrity, balance]);

  useEffect(() => {
    if (!mountRef.current) return;
    
    // Scene Setup (Sunny Blue Sky)
    const w = mountRef.current.clientWidth;
    const h = mountRef.current.clientHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#4DA8DA'); 
    scene.fog = new THREE.FogExp2('#4DA8DA', 0.015);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 200);
    camera.position.set(0, 8, 25);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const sunLight = new THREE.DirectionalLight(0xfff9e6, 1.8);
    sunLight.position.set(15, 25, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    scene.add(sunLight);

    // Ground
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x4CAF50, roughness: 0.9, metalness: 0.1 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Foundation
    const foundationMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });
    const foundation = new THREE.Mesh(new THREE.BoxGeometry(COLS * CELL_SIZE + 2, 2, CELL_SIZE * 3), foundationMat);
    foundation.position.set(0, 1, 0);
    foundation.receiveShadow = true;
    foundation.castShadow = true;
    scene.add(foundation);
    
    // Decorative Trees
    const addTree = (x: number, z: number, scale: number) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 2), new THREE.MeshStandardMaterial({ color: 0x5D4037 }));
      trunk.position.y = 1;
      trunk.castShadow = true;
      const leaves = new THREE.Mesh(new THREE.DodecahedronGeometry(2), new THREE.MeshStandardMaterial({ color: 0x2E7D32, flatShading: true }));
      leaves.position.y = 3;
      leaves.castShadow = true;
      tree.add(trunk);
      tree.add(leaves);
      tree.position.set(x, 0, z);
      tree.scale.setScalar(scale);
      scene.add(tree);
    };
    for (let i = 0; i < 12; i++) {
      addTree(Math.random() * 40 - 20, Math.random() * -20 - 5, Math.random() * 0.5 + 0.8);
      addTree(Math.random() * -20 - 15, Math.random() * 10 - 5, Math.random() * 0.5 + 0.8);
      addTree(Math.random() * 20 + 15, Math.random() * 10 - 5, Math.random() * 0.5 + 0.8);
    }

    // Decorative Farmhouses
    const addFarmhouse = (x: number, z: number, scale: number, rotationY: number) => {
      const house = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 3), new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.9 }));
      base.position.y = 1.5;
      base.castShadow = true;
      base.receiveShadow = true;
      
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0, 3, 2, 4), new THREE.MeshStandardMaterial({ color: 0x8A3324, roughness: 0.8 }));
      roof.position.y = 4;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      
      house.add(base);
      house.add(roof);
      house.position.set(x, 0, z);
      house.scale.setScalar(scale);
      house.rotation.y = rotationY;
      scene.add(house);
    };
    addFarmhouse(-18, -12, 0.9, Math.PI / 6);
    addFarmhouse(22, -18, 0.7, -Math.PI / 4);
    addFarmhouse(-28, -25, 0.8, Math.PI / 3);
    addFarmhouse(15, -28, 0.6, -Math.PI / 8);

    // Decorative Clouds
    const clouds: THREE.Group[] = [];
    const addCloud = (x: number, y: number, z: number) => {
      const cloud = new THREE.Group();
      const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
      for (let i = 0; i < 5; i++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(Math.random() * 1.5 + 1.5, 7, 7), cloudMat);
        p.position.set(Math.random() * 3 - 1.5, Math.random() * 2 - 1, Math.random() * 2 - 1);
        cloud.add(p);
      }
      cloud.position.set(x, y, z);
      scene.add(cloud);
      clouds.push(cloud);
    };
    for (let i = 0; i < 8; i++) {
      addCloud(Math.random() * 80 - 40, Math.random() * 15 + 15, Math.random() * -20 - 10);
    }

    // Game Variables
    let grid: ({ mesh: THREE.Mesh, id: number } | null)[][] = Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
    let placedMeshes: { mesh: THREE.Mesh, vx: number, vy: number, vz: number, rx: number, ry: number, rz: number }[] = [];
    let activeGroup: THREE.Group | null = null;
    let activeShapeData: ShapeData | null = null;
    let activeX = Math.floor(COLS / 2);
    let activeY = 20; 
    let moveDirection = 1;
    let moveTimer = 0;
    let isDropping = false;
    const dropSpeed = 0.4; 
    let shapeCounter = 0;
    
    const PLATFORM_Y = 2; 
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xD4AF37, roughness: 0.3, metalness: 0.8 });

    const spawnShape = () => {
      activeShapeData = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      activeGroup = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: activeShapeData.color, roughness: 0.7, metalness: 0.1 });
      
      activeShapeData.blocks.forEach((b: ShapeBlock) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE * 0.95, CELL_SIZE * 0.95, CELL_SIZE * 0.95), mat);
        mesh.position.set(b.x * CELL_SIZE, b.y * CELL_SIZE, 0);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        activeGroup!.add(mesh);

        const wire = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE, CELL_SIZE, CELL_SIZE), goldMat);
        wire.material.wireframe = true;
        mesh.add(wire);
      });

      let highestY = 0;
      for (let r = 0; r < ROWS; r++) {
        if (grid[r].some(cell => cell !== null)) highestY = r;
      }
      
      activeY = Math.min(ROWS - 2, highestY + 8);
      activeX = Math.floor(COLS / 2);
      
      activeGroup.position.set(START_X + activeX * CELL_SIZE, PLATFORM_Y + activeY * CELL_SIZE, 0);
      scene.add(activeGroup);
      isDropping = false;
    };

    const resetGame = () => {
      placedMeshes.forEach(m => scene.remove(m.mesh));
      if (activeGroup) scene.remove(activeGroup);
      grid = Array(ROWS).fill(null).map(() => Array(COLS).fill(null));
      placedMeshes = [];
      activeGroup = null;
      shapeCounter = 0;
      setScore(0);
      setIntegrity(100);
      setBalance(0);
      camera.position.set(0, 8, 25);
      spawnShape();
    };

    const checkCollision = (gridX: number, gridY: number) => {
      if (!activeShapeData) return true;
      for (const block of activeShapeData.blocks) {
        const targetX = gridX + block.x;
        const targetY = Math.floor(gridY) + block.y; 
        if (targetX < 0 || targetX >= COLS) return true; 
        if (targetY < 0) return true; 
        if (targetY < ROWS && grid[targetY][targetX] !== null) return true; 
      }
      return false;
    };

    const triggerExplosion = (reason: string) => {
      setFailureReason(reason);
      setGameState('gameover');
      placedMeshes.forEach(m => {
        m.vx = (Math.random() - 0.5) * 0.4;
        m.vy = Math.random() * 0.3 + 0.1;
        m.vz = (Math.random() - 0.5) * 0.4;
        m.rx = (Math.random() - 0.5) * 0.2;
        m.ry = (Math.random() - 0.5) * 0.2;
        m.rz = (Math.random() - 0.5) * 0.2;
      });
      if (activeGroup) scene.remove(activeGroup);
      activeGroup = null;
    };

    const lockShape = () => {
      if (!activeGroup || !activeShapeData) return;
      shapeCounter++;
      const mat = new THREE.MeshStandardMaterial({ color: activeShapeData.color, roughness: 0.7, metalness: 0.1 });
      let lockedAny = false;
      
      activeShapeData.blocks.forEach((block: ShapeBlock) => {
        const finalX = activeX + block.x;
        const finalY = Math.ceil(activeY) + block.y; 
        if (finalY >= 0 && finalY < ROWS && finalX >= 0 && finalX < COLS) {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(CELL_SIZE * 0.95, CELL_SIZE * 0.95, CELL_SIZE * 0.95), mat);
          mesh.position.set(START_X + finalX * CELL_SIZE, PLATFORM_Y + finalY * CELL_SIZE, 0);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          scene.add(mesh);
          grid[finalY][finalX] = { mesh, id: shapeCounter };
          placedMeshes.push({ mesh, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0 });
          lockedAny = true;
        }
      });

      scene.remove(activeGroup);
      activeGroup = null;
      if (!lockedAny) return;

      // Score
      let highestY = 0;
      for (let r = 0; r < ROWS; r++) {
        if (grid[r].some(cell => cell !== null)) highestY = r;
      }
      setScore(highestY + 1);

      // Balance
      let totalMass = 0;
      let sumX = 0;
      grid.forEach((row) => {
        row.forEach((cell, x) => {
          if (cell !== null) { totalMass++; sumX += x; }
        });
      });
      const centerOfMassX = sumX / totalMass;
      const idealCenter = (COLS - 1) / 2;
      const balancePercentage = ((centerOfMassX - idealCenter) / ((COLS - 1) / 2)) * 100;
      setBalance(Math.round(balancePercentage));

      if (Math.abs(balancePercentage) > 60) {
        triggerExplosion("Structural imbalance detected. The load shifted too heavily to one side.");
        return;
      }

      // Integrity (Voids)
      let voids = 0;
      for (let c = 0; c < COLS; c++) {
        let foundBlock = false;
        for (let r = ROWS - 1; r >= 0; r--) {
          if (grid[r][c] !== null) foundBlock = true;
          else if (foundBlock && grid[r][c] === null) voids++;
        }
      }
      const voidPenalty = Math.max(2, highestY * 0.5); 
      const newIntegrity = Math.max(0, 100 - (voids * voidPenalty));
      setIntegrity(Math.round(newIntegrity));

      if (newIntegrity < 20) {
        triggerExplosion("Catastrophic collapse. Too many unsupported internal voids.");
        return;
      }
      spawnShape();
    };

    const handleAction = () => {
      if (stateRef.current.gameState === 'idle') window.dispatchEvent(new CustomEvent('start-game'));
      else if (stateRef.current.gameState === 'playing' && activeGroup && !isDropping) isDropping = true;
    };

    const onWindowTrigger = (e: Event) => {
      if (e.type === 'start-game') resetGame();
      if (e.type === 'trigger-drop') handleAction();
      if (e.type === 'keydown' && (e as KeyboardEvent).code === 'Space') { e.preventDefault(); handleAction(); }
    };

    window.addEventListener('start-game', onWindowTrigger);
    window.addEventListener('trigger-drop', onWindowTrigger);
    window.addEventListener('keydown', onWindowTrigger);

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = performance.now();
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      clouds.forEach((c, i) => {
        c.position.x += 0.5 * dt * (i % 2 === 0 ? 1 : 0.5);
        if (c.position.x > 60) c.position.x = -60;
      });

      if (stateRef.current.gameState === 'playing' && activeGroup && activeShapeData) {
        if (!isDropping) {
          moveTimer += dt;
          if (moveTimer > 0.15) { 
            moveTimer = 0;
            const nextX = activeX + moveDirection;
            let canMove = true;
            for (const b of activeShapeData.blocks) {
              if (nextX + b.x < 0 || nextX + b.x >= COLS) canMove = false;
            }
            if (canMove) activeX = nextX;
            else { moveDirection *= -1; activeX += moveDirection; }
            activeGroup.position.x = START_X + activeX * CELL_SIZE;
          }
        } else {
          const nextY = activeY - (dropSpeed * dt * 60); 
          if (checkCollision(activeX, nextY)) lockShape();
          else { activeY = nextY; activeGroup.position.y = PLATFORM_Y + activeY * CELL_SIZE; }
        }

        let highestY = 0;
        for (let r = 0; r < ROWS; r++) { if (grid[r].some(cell => cell !== null)) highestY = r; }
        const targetCamY = Math.max(8, PLATFORM_Y + highestY * CELL_SIZE + 4);
        camera.position.y += (targetCamY - camera.position.y) * 2 * dt;
        camera.lookAt(0, camera.position.y - 4, 0);

      } else if (stateRef.current.gameState === 'gameover') {
        placedMeshes.forEach(m => {
          m.vy -= 9.8 * dt * 0.1; 
          m.mesh.position.x += m.vx;
          m.mesh.position.y += m.vy;
          m.mesh.position.z += m.vz;
          m.mesh.rotation.x += m.rx;
          m.mesh.rotation.y += m.ry;
          m.mesh.rotation.z += m.rz;
        });
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('start-game', onWindowTrigger);
      window.removeEventListener('trigger-drop', onWindowTrigger);
      window.removeEventListener('keydown', onWindowTrigger);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [setScore, setGameState, setIntegrity, setBalance, setFailureReason]);

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full cursor-pointer touch-none outline-none" 
      onClick={() => window.dispatchEvent(new CustomEvent('trigger-drop'))} 
    />
  );
}
