// import { Box, Sphere } from "@react-three/drei";
// import { Canvas, useFrame, extend, useThree } from "@react-three/fiber";
// import { Physics, RigidBody, CuboidCollider, BallCollider } from "@react-three/rapier";
// import { Suspense, useRef, useEffect, useState } from "react";
// import * as THREE from "three";
// import CameraControls from "camera-controls";
// import * as holdEvent from "hold-event";
// import RenderShape from "./objects/RenderShape";
// import { Ground } from "./Ground";
// import { FloatingBox } from "./objects/FloatingBox";
// import { OrbitingSphere } from "./objects/OrbitingSphere";
// import CameraControlsComponent from "../CameraControls";



// const Scene = () => {
//   const [boxPosition, setBoxPosition] = useState({ x: 10, y: 1, z: 3 });


//   const { camera, gl } = useThree();
//   const cameraControlsRef = useRef();
//   const clock = useRef(new THREE.Clock());

//   useEffect(() => {
//     const controls = new CameraControls(camera, gl.domElement);
//     cameraControlsRef.current = controls;

//     // Explicitly configure mouse buttons
//     controls.mouseButtons.left = CameraControls.ACTION.NONE;
//     controls.mouseButtons.wheel = CameraControls.ACTION.NONE;
//     controls.mouseButtons.right = CameraControls.ACTION.ROTATE;

//     const KEYCODE = {
//       W: 'KeyW',
//       A: 'KeyA',
//       S: 'KeyS',
//       D: 'KeyD',
//       SPACE: 'Space',
//       SHIFT: 'ShiftLeft',
//       ARROW_LEFT: 'ArrowLeft',
//       ARROW_UP: 'ArrowUp',
//       ARROW_RIGHT: 'ArrowRight',
//       ARROW_DOWN: 'ArrowDown',
//     };

//     const wKey = new holdEvent.KeyboardKeyHold(KEYCODE.W, 16.666);
//     const aKey = new holdEvent.KeyboardKeyHold(KEYCODE.A, 16.666);
//     const sKey = new holdEvent.KeyboardKeyHold(KEYCODE.S, 16.666);
//     const dKey = new holdEvent.KeyboardKeyHold(KEYCODE.D, 16.666);
//     const spaceKey = new holdEvent.KeyboardKeyHold(KEYCODE.SPACE, 16.666);
//     const shiftKey = new holdEvent.KeyboardKeyHold(KEYCODE.SHIFT, 16.666);

    
//     aKey.addEventListener("holding", (event) => {
//       controls.truck(-0.05 * event.deltaTime, 0, true);
//     });
//     dKey.addEventListener("holding", (event) => {
//       controls.truck(0.05 * event.deltaTime, 0, true);
//     });
//     wKey.addEventListener("holding", (event) => {
//       controls.forward(0.05 * event.deltaTime, true);
//     });
//     sKey.addEventListener("holding", (event) => {
//       controls.forward(-0.05 * event.deltaTime, true);
//     });
//     spaceKey.addEventListener("holding", (event) => {
//       controls.truck(0, -0.05 * event.deltaTime, true); // Move up
//     });
//     shiftKey.addEventListener("holding", (event) => {
//       controls.truck(0, 0.05 * event.deltaTime, true); // Move down
//     });

//     const leftKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_LEFT, 100);
//     const rightKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_RIGHT, 100);
//     const upKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_UP, 100);
//     const downKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_DOWN, 100);

//     leftKey.addEventListener("holding", (event) => {
//       controls.rotate(-0.1 * THREE.MathUtils.DEG2RAD * event.deltaTime, 0, true);
//     });
//     rightKey.addEventListener("holding", (event) => {
//       controls.rotate(0.1 * THREE.MathUtils.DEG2RAD * event.deltaTime, 0, true);
//     });
//     upKey.addEventListener("holding", (event) => {
//       controls.rotate(0, -0.05 * THREE.MathUtils.DEG2RAD * event.deltaTime, true);
//     });
//     downKey.addEventListener("holding", (event) => {
//       controls.rotate(0, 0.05 * THREE.MathUtils.DEG2RAD * event.deltaTime, true);
//     });

//     return () => {
//       controls.dispose();
//     };
//   }, [camera, gl.domElement]);

//   useFrame((state, delta) => {
//     if (cameraControlsRef.current) {
//       const elapsed = clock.current.getElapsedTime();
//       cameraControlsRef.current.update(delta);
//     }
//   });

//   const handleBoxUpdate = (position) => {
//     setBoxPosition(position);
//   };

//   return (
//     <>
//       <FloatingBox onUpdate={handleBoxUpdate} />
//       <OrbitingSphere boxPosition={boxPosition} />
//       <Ground />
//     </>
//   );
// };


// export default Scene;


// working cleaned up
// const Scene = () => {
//   const [boxPosition, setBoxPosition] = useState({ x: 10, y: 1, z: 3 });

//   const handleBoxUpdate = (position) => {
//     setBoxPosition(position);
//   };

//   return (
//     <>
//       <CameraControlsComponent/>
//       <OrbitingSphere boxPosition={boxPosition} />
//       <FloatingBox onUpdate={handleBoxUpdate} />
//       <RenderShape />
//       <Ground />
//     </>
//   );
// };

// export default Scene;



import { useState } from "react";
import { Ground } from "./objects/Ground";
import CameraControls from "./camera/CameraControls";
import RenderShape from "./objects/RenderShape";
import { Sky, Stars } from "@react-three/drei";
import { Vector3 } from "three";

const Scene = () => {
  const [boxPosition, setBoxPosition] = useState({ x: 10, y: 1, z: 3 });

  const handleBoxUpdate = (position) => {
    setBoxPosition(position);
  };

  return (
    <> 
      <CameraControls />
      <Stars radius={200} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Ground />
    </>
  );
};

export default Scene;
