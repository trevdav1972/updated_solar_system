// import { RigidBody, CuboidCollider } from "@react-three/rapier";
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";

// const RenderShape = ({ref}) => {
//   const shapes = useShapeStorage((state) => state.shapes);

//   return (
//     <>
//       {shapes.map((shape) => (
//         <RigidBody key={shape.id} position={shape.position} type={shape.type}>
//           <Box ref={ref} args={shape.size} key={shape.id}>
//             <meshStandardMaterial attach="material" color="red" />
//           </Box>
//           <CuboidCollider args={shape.size.map(s => s / 2)} />
//         </RigidBody>
//       ))}
//     </>
//   );
// };

// export default RenderShape;


// working with movment up and down when in a group
// import { RigidBody, CuboidCollider } from "@react-three/rapier";
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const newY = groupShape.position[1] + Math.sin(time) * 4;

//           // Update the position of the shape in the physics world
//           const shapeRef = shapeRefs.current[shape.id];
//           if (shapeRef) {
//             shapeRef.setTranslation({ x: shape.position[0], y: newY, z: shape.position[2] });
//           }
//         }
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <RigidBody
//           key={shape.id}
//           position={shape.position}
//           type={shape.type}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//         >
//           <Box args={shape.size} key={shape.id}>
//             <meshStandardMaterial attach="material" color="red" />
//           </Box>
//           {/* <CuboidCollider args={shape.size.map((s) => s / 2)} /> */}
//         </RigidBody>
//       ))}
//     </>
//   );
// };

// export default RenderShape;



// Orbit is working
// import { RigidBody, CuboidCollider } from "@react-three/rapier";
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time;
//           const radius = 5; // Define the radius of the orbit
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape in the physics world
//           const shapeRef = shapeRefs.current[shape.id];
//           if (shapeRef) {
//             shapeRef.setTranslation({ x: newX, y: shape.position[1], z: newZ });
//           }
//         }
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <RigidBody
//           key={shape.id}
//           position={shape.position}
//           type={shape.type}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//         >
//           <Box args={shape.size} key={shape.id}>
//             <meshStandardMaterial attach="material" color="red" />
//           </Box>
//           <CuboidCollider args={shape.size.map((s) => s / 2)} />
//         </RigidBody>
//       ))}
//     </>
//   );
// };

// export default RenderShape;

// Orbit is working but physics object and meshe start moving down reason unknown
// import { RigidBody, CuboidCollider } from "@react-three/rapier";
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time;
//           const radius = 5; // Define the radius of the orbit
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape in the physics world
//           const shapeRef = shapeRefs.current[shape.id];
//           if (shapeRef) {
//             shapeRef.setTranslation({ x: newX, y: shape.position[1], z: newZ });
//           }

//           // Update the position of the visual mesh
//           shape.position[0] = newX;
//           shape.position[2] = newZ;
//         }
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <RigidBody
//           key={shape.id}
//           position={shape.position}
//           type={shape.type}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//         >
//           <Box args={shape.size} key={shape.id}>
//             <meshStandardMaterial attach="material" color="red" />
//           </Box>
//           <CuboidCollider args={shape.size.map((s) => s / 2)} />
//         </RigidBody>
//       ))}
//     </>
//   );
// };

// export default RenderShape;

// Orbit works with mesh
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time;
//           const radius = 5; // Define the radius of the orbit
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape
//           shape.position[0] = newX;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           const shapeRef = shapeRefs.current[shape.id];
//           if (shapeRef) {
//             shapeRef.position.set(newX, shape.position[1], newZ);
//           }
//         }
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//         >
//           <Box args={shape.size} />
//           <meshStandardMaterial attach="material" color="red" />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;


// perfectly working for mesh orbiting around object
// import { Box } from "@react-three/drei";
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time;
//           const radius = 5; // Define the radius of the orbit
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//          const newY = groupShape.position[1] //+ Math.sin(angle) * 2; // Move up and down by 2 units
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape relative to the group head
//           shape.position[0] = newX;
//           shape.position[1] = newY;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           const shapeRef = shapeRefs.current[shape.id];
//           if (shapeRef) {
//             shapeRef.position.set(newX, newY, newZ);
//           }
//         }
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//         >
//           <Box args={shape.size} />
//           <meshStandardMaterial attach="material" color="red" />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;

// // works perfectly using box 
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";
// import * as THREE from "three";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       const shapeRef = shapeRefs.current[shape.id];

//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time * shape.speed;
//           const radius = shape.radius;
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newY = groupShape.position[1]; // Move up and down by 2 units if needed
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape relative to the group head
//           shape.position[0] = newX;
//           shape.position[1] = newY;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           if (shapeRef) {
//             shapeRef.position.set(newX, newY, newZ);
//           }
//         }
//       }

//       // Apply rotation if any
//       if (shapeRef) {
//         shapeRef.rotation.set(shape.rotation[0], shape.rotation[1], shape.rotation[2]);
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//           rotation={shape.rotation}
//         >
//           <boxGeometry args={shape.size} />
//           <meshStandardMaterial color="red" />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;




// // works perfectly using Sphere
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";
// import * as THREE from "three";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       const shapeRef = shapeRefs.current[shape.id];

//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time * shape.speed;
//           const radius = shape.radius;
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newY = groupShape.position[1];
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape relative to the group head
//           shape.position[0] = newX;
//           shape.position[1] = newY;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           if (shapeRef) {
//             shapeRef.position.set(newX, newY, newZ);
//           }
//         }
//       }

//       // Apply rotation if any
//       if (shapeRef) {
//         shapeRef.rotation.set(shape.rotation[0], shape.rotation[1], shape.rotation[2]);
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//           rotation={shape.rotation}
//         >
//           <sphereGeometry args={[shape.size[0], shape.size[1], shape.size[2]]} />
//           <meshStandardMaterial color="red" />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;


// // working perfectly 
// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";
// import * as THREE from "three";

// const RenderShape = () => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       const shapeRef = shapeRefs.current[shape.id];

//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time * shape.speed * (shape.rotateReverse ? -1 : 1);
//           const radius = shape.radius;
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newY = groupShape.position[1];
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape relative to the group head
//           shape.position[0] = newX;
//           shape.position[1] = newY;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           if (shapeRef) {
//             shapeRef.position.set(newX, newY, newZ);
//           }
//         }
//       }

//       // Apply rotation if any
//       if (shapeRef) {
//         shapeRef.rotation.set(shape.rotation[0], shape.rotation[1], shape.rotation[2]);
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//           rotation={shape.rotation}
//         >
//           <sphereGeometry args={[shape.size[0], shape.size[1], shape.size[2]]} />
//           <meshStandardMaterial color={shape.color} />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;




// import { useShapeStorage } from "../../storage/addShape";
// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// const RenderShape = ({ selectedShapeId }) => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const shapeRefs = useRef({});

//   useFrame((state) => {
//     const time = state.clock.getElapsedTime();
//     shapes.forEach((shape) => {
//       const shapeRef = shapeRefs.current[shape.id];

//       if (shape.group) {
//         const groupShape = shapes.find((s) => s.id === shape.group);
//         if (groupShape) {
//           const angle = time * shape.speed * (shape.rotateReverse ? -1 : 1);
//           const radius = shape.radius;
//           const newX = groupShape.position[0] + Math.sin(angle) * radius;
//           const newY = groupShape.position[1];
//           const newZ = groupShape.position[2] + Math.cos(angle) * radius;

//           // Update the position of the shape relative to the group head
//           shape.position[0] = newX;
//           shape.position[1] = newY;
//           shape.position[2] = newZ;

//           // Update the position of the visual mesh
//           if (shapeRef) {
//             shapeRef.position.set(newX, newY, newZ);
//           }
//         }
//       }

//       // Apply rotation if any
//       if (shapeRef) {
//         shapeRef.rotation.set(shape.rotation[0], shape.rotation[1], shape.rotation[2]);
//       }
//     });
//   });

//   return (
//     <>
//       {shapes.map((shape) => (
//         <mesh
//           key={shape.id}
//           position={shape.position}
//           ref={(ref) => {
//             if (ref) {
//               shapeRefs.current[shape.id] = ref;
//             }
//           }}
//           rotation={shape.rotation}
//         >
//           <sphereGeometry args={[shape.size[0], shape.size[1], shape.size[2]]} />
//           <meshStandardMaterial color={shape.id === selectedShapeId ? 'lightgrey' : shape.color} />
//         </mesh>
//       ))}
//     </>
//   );
// };

// export default RenderShape;




import { Box } from "@react-three/drei";
import { useShapeStorage } from "../../storage/addShape";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const RenderShape = ({selectedShapeId}) => {
  const shapes = useShapeStorage((state) => state.shapes);
  const shapeRefs = useRef({});

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    shapes.forEach((shape) => {
      const shapeRef = shapeRefs.current[shape.id];

      if (shape.group) {
        const groupShape = shapes.find((s) => s.id === shape.group);
        if (groupShape) {
          const angle = time * shape.speed;
          const radiusX = shape.radiusX;
          const radiusY = shape.radiusY;
          const radiusZ = shape.radiusZ;
          const newX = groupShape.position[0] + Math.sin(angle) * radiusX;
          const newY = groupShape.position[1] + Math.sin(angle) * radiusY; 
          const newZ = groupShape.position[2] + Math.cos(angle) * radiusZ;

          // Update the position of the shape relative to the group head
          shape.position[0] = newX;
          shape.position[1] = newY;
          shape.position[2] = newZ;

          // Update the position of the visual mesh
          if (shapeRef) {
            shapeRef.position.set(newX, newY, newZ);
          }
        }
      }

      // Apply rotation if any
      if (shapeRef) {
        shapeRef.rotation.set(shape.rotation[0], shape.rotation[1], shape.rotation[2]);
      }
    });
  });

  return (
    <>
      {shapes.map((shape) => (
        <mesh
          key={shape.id}
          position={shape.position}
          ref={(ref) => {
            if (ref) {
              shapeRefs.current[shape.id] = ref;
            }
          }}
          rotation={shape.rotation}
        >
          <sphereGeometry args={shape.size} />
          <meshStandardMaterial color={shape.id === selectedShapeId ? 'lightgrey' : shape.color} />
        </mesh>
      ))}
    </>
  );
};

export default RenderShape;
