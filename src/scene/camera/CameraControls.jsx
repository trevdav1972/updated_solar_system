// import React, { useRef, useEffect } from 'react';
// import { useFrame, useThree } from '@react-three/fiber';
// import * as THREE from 'three';
// import CameraControls from 'camera-controls';
// import * as holdEvent from 'hold-event';

// // Extend the Three.js with CameraControls
// CameraControls.install({ THREE });

// const CameraControlsComponent = () => {
//   const { camera, gl } = useThree();
//   const cameraControlsRef = useRef();
//   const clock = useRef(new THREE.Clock());

//   useEffect(() => {
//     const controls = new CameraControls(camera, gl.domElement);
//     cameraControlsRef.current = controls;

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
//       controls.truck(0, -0.05 * event.deltaTime, true);
//     });
//     shiftKey.addEventListener("holding", (event) => {
//       controls.truck(0, 0.05 * event.deltaTime, true);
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

//   return null;
// };

// export default CameraControlsComponent;





import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useXR, VRButton, XR } from '@react-three/xr';
import * as THREE from 'three';
import CameraControls from 'camera-controls';
import * as holdEvent from 'hold-event';

// Extend the Three.js with CameraControls
CameraControls.install({ THREE });

const CameraControlsComponent = () => {
  const { camera, gl } = useThree();
  const cameraControlsRef = useRef();
  const clock = useRef(new THREE.Clock());
  const { controllers } = useXR();

  useEffect(() => {
    const controls = new CameraControls(camera, gl.domElement);
    cameraControlsRef.current = controls;

    controls.mouseButtons.left = CameraControls.ACTION.NONE;
    controls.mouseButtons.wheel = CameraControls.ACTION.NONE;
    controls.mouseButtons.right = CameraControls.ACTION.ROTATE;

    const KEYCODE = {
      W: 'KeyW',
      A: 'KeyA',
      S: 'KeyS',
      D: 'KeyD',
      SPACE: 'Space',
      SHIFT: 'ShiftLeft',
      ARROW_LEFT: 'ArrowLeft',
      ARROW_UP: 'ArrowUp',
      ARROW_RIGHT: 'ArrowRight',
      ARROW_DOWN: 'ArrowDown',
    };

    const wKey = new holdEvent.KeyboardKeyHold(KEYCODE.W, 16.666);
    const aKey = new holdEvent.KeyboardKeyHold(KEYCODE.A, 16.666);
    const sKey = new holdEvent.KeyboardKeyHold(KEYCODE.S, 16.666);
    const dKey = new holdEvent.KeyboardKeyHold(KEYCODE.D, 16.666);
    const spaceKey = new holdEvent.KeyboardKeyHold(KEYCODE.SPACE, 16.666);
    const shiftKey = new holdEvent.KeyboardKeyHold(KEYCODE.SHIFT, 16.666);

    aKey.addEventListener("holding", (event) => {
      controls.truck(-0.05 * event.deltaTime, 0, true);
    });
    dKey.addEventListener("holding", (event) => {
      controls.truck(0.05 * event.deltaTime, 0, true);
    });
    wKey.addEventListener("holding", (event) => {
      controls.forward(0.05 * event.deltaTime, true);
    });
    sKey.addEventListener("holding", (event) => {
      controls.forward(-0.05 * event.deltaTime, true);
    });
    spaceKey.addEventListener("holding", (event) => {
      controls.truck(0, -0.05 * event.deltaTime, true);
    });
    shiftKey.addEventListener("holding", (event) => {
      controls.truck(0, 0.05 * event.deltaTime, true);
    });

    const leftKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_LEFT, 100);
    const rightKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_RIGHT, 100);
    const upKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_UP, 100);
    const downKey = new holdEvent.KeyboardKeyHold(KEYCODE.ARROW_DOWN, 100);

    leftKey.addEventListener("holding", (event) => {
      controls.rotate(-0.1 * THREE.MathUtils.DEG2RAD * event.deltaTime, 0, true);
    });
    rightKey.addEventListener("holding", (event) => {
      controls.rotate(0.1 * THREE.MathUtils.DEG2RAD * event.deltaTime, 0, true);
    });
    upKey.addEventListener("holding", (event) => {
      controls.rotate(0, -0.05 * THREE.MathUtils.DEG2RAD * event.deltaTime, true);
    });
    downKey.addEventListener("holding", (event) => {
      controls.rotate(0, 0.05 * THREE.MathUtils.DEG2RAD * event.deltaTime, true);
    });

    return () => {
      controls.dispose();
    };
  }, [camera, gl.domElement]);

  useFrame((state, delta) => {
    if (cameraControlsRef.current) {
      const elapsed = clock.current.getElapsedTime();
      cameraControlsRef.current.update(delta);
    }

    // VR Joystick controls
    controllers.forEach((controller) => {
      if (controller.inputSource.handedness === 'right') {
        const { axes } = controller.inputSource.gamepad;
        const [x, y] = axes;

        if (x !== 0) {
          cameraControlsRef.current.rotate(x * 0.05 * THREE.MathUtils.DEG2RAD, 0, true);
        }

        if (y !== 0) {
          cameraControlsRef.current.forward(-y * 0.05 * delta, true);
        }
      }

      if (controller.inputSource.handedness === 'left') {
        const { axes } = controller.inputSource.gamepad;
        const [x, y] = axes;

        if (x !== 0) {
          cameraControlsRef.current.truck(x * 0.05 * delta, 0, true);
        }

        if (y !== 0) {
          cameraControlsRef.current.truck(0, y * 0.05 * delta, true);
        }
      }
    });
  });

  return null;
};

export default CameraControlsComponent;
