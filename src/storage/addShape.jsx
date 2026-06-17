// // working perfectly 
// import create from 'zustand';

// const sunId = 'sun';
// const mercuryId = 'mercury';
// const venusId = 'venus';
// const earthId = 'earth';
// const marsId = 'mars';
// const jupiterId = 'jupiter';
// const saturnId = 'saturn';
// const uranusId = 'uranus';
// const neptuneId = 'neptune';

// export const useShapeStorage = create((set) => ({
//   shapes: [
//     // Central star
//     { id: sunId, position: [0, 0, 0], size: [5, 32, 32], type: 'fixed', group: null, radius: 0, speed: 0, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Sun' },

//     // Planets
//     { id: mercuryId, position: [7, 0, 0], size: [0.4, 32, 32], type: 'dynamic', group: sunId, radius: 7, speed: 1.59, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'Mercury' },
//     { id: venusId, position: [10, 0, 0], size: [0.95, 32, 32], type: 'dynamic', group: sunId, radius: 10, speed: 1.17, rotation: [0, 0, 0], rotateReverse: false, color: 'orange', name: 'Venus' },
//     { id: earthId, position: [13, 0, 0], size: [1, 32, 32], type: 'dynamic', group: sunId, radius: 13, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Earth' },
//     { id: marsId, position: [16, 0, 0], size: [0.53, 32, 32], type: 'dynamic', group: sunId, radius: 16, speed: 0.8, rotation: [0, 0, 0], rotateReverse: false, color: 'red', name: 'Mars' },
//     { id: jupiterId, position: [22, 0, 0], size: [2.2, 32, 32], type: 'dynamic', group: sunId, radius: 22, speed: 0.43, rotation: [0, 0, 0], rotateReverse: false, color: 'brown', name: 'Jupiter' },
//     { id: saturnId, position: [30, 0, 0], size: [1.8, 32, 32], type: 'dynamic', group: sunId, radius: 30, speed: 0.32, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Saturn' },
//     { id: uranusId, position: [38, 0, 0], size: [1.2, 32, 32], type: 'dynamic', group: sunId, radius: 38, speed: 0.22, rotation: [0, 0, 0], rotateReverse: false, color: 'lightblue', name: 'Uranus' },
//     { id: neptuneId, position: [45, 0, 0], size: [1.1, 32, 32], type: 'dynamic', group: sunId, radius: 45, speed: 0.18, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Neptune' },

//     // Moons for Earth
//     { id: 'moon', position: [13 + 1, 0, 0], size: [0.27, 32, 32], type: 'dynamic', group: earthId, radius: 1.2, speed: 12.5, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Moon' },
    
//     // Moons for Mars
//     { id: 'phobos', position: [16 + 0.6, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 0.6, speed: 20, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Phobos' },
//     { id: 'deimos', position: [16 + 1.2, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 2.2, speed: 10, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Deimos' },
//   ],
//   addShape: (x, y, z, type) =>
//     set((state) => ({
//       shapes: [
//         ...state.shapes,
//         { id: `shape-${state.shapes.length}`, position: [x, y, z], size: [1, 32, 32], type: type, group: null, radius: 5, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'red', name: 'New Shape' },
//       ],
//     })),
//   updateShape: (id, newProperties) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === id ? { ...shape, ...newProperties } : shape
//       ),
//     })),
//   deleteShape: (id) =>
//     set((state) => ({
//       shapes: state.shapes.filter((shape) => shape.id !== id),
//     })),
//   clearShapes: () =>
//     set(() => ({
//       shapes: [],
//     })),
//   addToGroup: (shapeId, groupId) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === shapeId ? { ...shape, group: groupId } : shape
//       ),
//     })),
// }));










// works perfect, dosnt have double id prevention TODO use this to figure out runing twice bug in chat interface
// import { nanoid } from 'nanoid';
// import create from 'zustand';


// const sunId = 'sun';
// const mercuryId = 'mercury';
// const venusId = 'venus';
// const earthId = 'earth';
// const marsId = 'mars';
// const jupiterId = 'jupiter';
// const saturnId = 'saturn';
// const uranusId = 'uranus';
// const neptuneId = 'neptune';

// export const useShapeStorage = create((set) => ({




//   shapes: [
//     // Central star
//     { id: sunId, position: [0, 0, 0], size: [5, 32, 32], type: 'fixed', group: null, radius: 0, speed: 0, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Sun' },

//     // Planets
//     { id: mercuryId, position: [7, 0, 0], size: [0.4, 32, 32], type: 'dynamic', group: sunId, radius: 7, speed: 1.59, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'Mercury' },
//     { id: venusId, position: [10, 0, 0], size: [0.95, 32, 32], type: 'dynamic', group: sunId, radius: 10, speed: 1.17, rotation: [0, 0, 0], rotateReverse: false, color: 'orange', name: 'Venus' },
//     { id: earthId, position: [13, 0, 0], size: [1, 32, 32], type: 'dynamic', group: sunId, radius: 13, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Earth' },
//     { id: marsId, position: [16, 0, 0], size: [0.53, 32, 32], type: 'dynamic', group: sunId, radius: 16, speed: 0.8, rotation: [0, 0, 0], rotateReverse: false, color: 'red', name: 'Mars' },
//     { id: jupiterId, position: [22, 0, 0], size: [2.2, 32, 32], type: 'dynamic', group: sunId, radius: 22, speed: 0.43, rotation: [0, 0, 0], rotateReverse: false, color: 'brown', name: 'Jupiter' },
//     { id: saturnId, position: [30, 0, 0], size: [1.8, 32, 32], type: 'dynamic', group: sunId, radius: 30, speed: 0.32, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Saturn' },
//     { id: uranusId, position: [38, 0, 0], size: [1.2, 32, 32], type: 'dynamic', group: sunId, radius: 38, speed: 0.22, rotation: [0, 0, 0], rotateReverse: false, color: 'lightblue', name: 'Uranus' },
//     { id: neptuneId, position: [45, 0, 0], size: [1.1, 32, 32], type: 'dynamic', group: sunId, radius: 45, speed: 0.18, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Neptune' },

//     // Moons for Earth
//     { id: 'moon', position: [13 + 1, 0, 0], size: [0.27, 32, 32], type: 'dynamic', group: earthId, radius: 1.2, speed: 12.5, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Moon' },
    
//     // Moons for Mars
//     { id: 'phobos', position: [16 + 0.6, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 0.6, speed: 20, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Phobos' },
//     { id: 'deimos', position: [16 + 1.2, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 2.2, speed: 10, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Deimos' },
//   ],
//   addShape: (x, y, z, size, type) =>
//     set((state) => ({
//       shapes: [
//         ...state.shapes,
//         { id: nanoid(), position: [x, y, z], size: size, type: type, group: null, radius: 5, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'New Shape' },
//       ],
//     })),
//   addShapeWithId: (id, x, y, z, size, type, group = null, radius = 5, speed = 1, rotation = [0, 0, 0], rotateReverse = false, color = 'gray', name = 'New Shape') =>
//     set((state) => ({
//       shapes: [
//         ...state.shapes,
//         { id, position: [x, y, z], size: size, type: type, group, radius, speed, rotation, rotateReverse, color, name },
//       ],
//     })),
//   updateShape: (id, newProperties) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === id ? { ...shape, ...newProperties } : shape
//       ),
//     })),
//   addToGroup: (shapeId, groupId) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === shapeId ? { ...shape, group: groupId } : shape
//       ),
//     })),
//   deleteShape: (id) =>
//     set((state) => ({
//       shapes: state.shapes.filter((shape) => shape.id !== id),
//     })),
//   clearShapes: () => set({ shapes: [] }),
// }));




// prevents the the same id from being used twice 
// import { nanoid } from 'nanoid';
// import create from 'zustand';

// const sunId = 'sun';
// const mercuryId = 'mercury';
// const venusId = 'venus';
// const earthId = 'earth';
// const marsId = 'mars';
// const jupiterId = 'jupiter';
// const saturnId = 'saturn';
// const uranusId = 'uranus';
// const neptuneId = 'neptune';

// export const useShapeStorage = create((set) => ({
  // shapes: [
  //   // Central star
  //   { id: sunId, position: [0, 0, 0], size: [5, 32, 32], type: 'fixed', group: null, radius: 0, speed: 0, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Sun' },

  //   // Planets
  //   { id: mercuryId, position: [7, 0, 0], size: [0.4, 32, 32], type: 'dynamic', group: sunId, radius: 7, speed: 1.59, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'Mercury' },
  //   { id: venusId, position: [10, 0, 0], size: [0.95, 32, 32], type: 'dynamic', group: sunId, radius: 10, speed: 1.17, rotation: [0, 0, 0], rotateReverse: false, color: 'orange', name: 'Venus' },
  //   { id: earthId, position: [13, 0, 0], size: [1, 32, 32], type: 'dynamic', group: sunId, radius: 13, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Earth' },
  //   { id: marsId, position: [16, 0, 0], size: [0.53, 32, 32], type: 'dynamic', group: sunId, radius: 16, speed: 0.8, rotation: [0, 0, 0], rotateReverse: false, color: 'red', name: 'Mars' },
  //   { id: jupiterId, position: [22, 0, 0], size: [2.2, 32, 32], type: 'dynamic', group: sunId, radius: 22, speed: 0.43, rotation: [0, 0, 0], rotateReverse: false, color: 'brown', name: 'Jupiter' },
  //   { id: saturnId, position: [30, 0, 0], size: [1.8, 32, 32], type: 'dynamic', group: sunId, radius: 30, speed: 0.32, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Saturn' },
  //   { id: uranusId, position: [38, 0, 0], size: [1.2, 32, 32], type: 'dynamic', group: sunId, radius: 38, speed: 0.22, rotation: [0, 0, 0], rotateReverse: false, color: 'lightblue', name: 'Uranus' },
  //   { id: neptuneId, position: [45, 0, 0], size: [1.1, 32, 32], type: 'dynamic', group: sunId, radius: 45, speed: 0.18, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Neptune' },

  //   // Moons for Earth
  //   { id: 'moon', position: [13 + 1, 0, 0], size: [0.27, 32, 32], type: 'dynamic', group: earthId, radius: 1.2, speed: 12.5, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Moon' },
    
  //   // Moons for Mars
  //   { id: 'phobos', position: [16 + 0.6, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 0.6, speed: 20, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Phobos' },
  //   { id: 'deimos', position: [16 + 1.2, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: marsId, radius: 2.2, speed: 10, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Deimos' },
  // ],
//   addShape: (x, y, z, size, type) =>
//     set((state) => ({
//       shapes: [
//         ...state.shapes,
//         { id: nanoid(), position: [x, y, z], size: size, type: type, group: null, radius: 5, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'New Shape' },
//       ],
//     })),
//   addShapeWithId: (id, x, y, z, size, type, group = null, radius = 5, speed = 1, rotation = [0, 0, 0], rotateReverse = false, color = 'gray', name = 'New Shape') =>
//     set((state) => {
//       if (state.shapes.some(shape => shape.id === id)) {
//         // If a shape with the same ID already exists, return the state unchanged
//         return state;
//       }
//       return {
//         shapes: [
//           ...state.shapes,
//           { id, position: [x, y, z], size: size, type: type, group, radius, speed, rotation, rotateReverse, color, name },
//         ],
//       };
//     }),
//   updateShape: (id, newProperties) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === id ? { ...shape, ...newProperties } : shape
//       ),
//     })),
//   addToGroup: (shapeId, groupId) =>
//     set((state) => ({
//       shapes: state.shapes.map((shape) =>
//         shape.id === shapeId ? { ...shape, group: groupId } : shape
//       ),
//     })),
//   deleteShape: (id) =>
//     set((state) => ({
//       shapes: state.shapes.filter((shape) => shape.id !== id),
//     })),
//   clearShapes: () => set({ shapes: [] }),
// }));




import { nanoid } from 'nanoid';
import create from 'zustand';

export const useShapeStorage = create((set) => ({
  shapes: [
    // Central star
    { id: 'sun', position: [0, 0, 0], size: [5, 32, 32], type: 'fixed', group: null, radiusX: 0, radiusY: 0, radiusZ: 0, speed: 0, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Sun' },
  
    // Planets
    { id: 'mercury', position: [7, 0, 0], size: [0.38, 32, 32], type: 'dynamic', group: 'sun', radiusX: 7, radiusY: 0.85, radiusZ: 7, speed: 4.15, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'Mercury' },
    { id: 'venus', position: [10, 0, 0], size: [0.95, 32, 32], type: 'dynamic', group: 'sun', radiusX: 10, radiusY: 0.59, radiusZ: 10, speed: 1.62, rotation: [0, 0, 0], rotateReverse: false, color: 'orange', name: 'Venus' },
    { id: 'earth', position: [13, 0, 0], size: [1, 32, 32], type: 'dynamic', group: 'sun', radiusX: 13, radiusY: 0, radiusZ: 13, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Earth' },
    { id: 'mars', position: [16, 0, 0], size: [0.53, 32, 32], type: 'dynamic', group: 'sun', radiusX: 16, radiusY: 0.52, radiusZ: 16, speed: 0.53, rotation: [0, 0, 0], rotateReverse: false, color: 'red', name: 'Mars' },
    { id: 'jupiter', position: [22, 0, 0], size: [2.2, 32, 32], type: 'dynamic', group: 'sun', radiusX: 22, radiusY: 0.28, radiusZ: 22, speed: 0.084, rotation: [0, 0, 0], rotateReverse: false, color: 'brown', name: 'Jupiter' },
    { id: 'saturn', position: [30, 0, 0], size: [1.8, 32, 32], type: 'dynamic', group: 'sun', radiusX: 30, radiusY: 1.3, radiusZ: 30, speed: 0.034, rotation: [0, 0, 0], rotateReverse: false, color: 'yellow', name: 'Saturn' },
    { id: 'uranus', position: [38, 0, 0], size: [1.2, 32, 32], type: 'dynamic', group: 'sun', radiusX: 38, radiusY: 0.51, radiusZ: 38, speed: 0.011, rotation: [0, 0, 0], rotateReverse: false, color: 'lightblue', name: 'Uranus' },
    { id: 'neptune', position: [45, 0, 0], size: [1.1, 32, 32], type: 'dynamic', group: 'sun', radiusX: 45, radiusY: 0.57, radiusZ: 45, speed: 0.006, rotation: [0, 0, 0], rotateReverse: false, color: 'blue', name: 'Neptune' },
  
    // Moons for Earth
    { id: 'moon', position: [13 + 1, 0, 0], size: [0.27, 32, 32], type: 'dynamic', group: 'earth', radiusX: 1.2, radiusY: 0.1, radiusZ: 1.2, speed: 12.5, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Moon' },
    
    // Moons for Mars
    { id: 'phobos', position: [16 + 0.6, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: 'mars', radiusX: 0.6, radiusY: 0.02, radiusZ: 0.6, speed: 20, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Phobos' },
    { id: 'deimos', position: [16 + 1.2, 0, 0], size: [0.1, 32, 32], type: 'dynamic', group: 'mars', radiusX: 2.2, radiusY: 0.01, radiusZ: 2.2, speed: 10, rotation: [0, 0, 0], rotateReverse: false, color: 'grey', name: 'Deimos' },
  ],
  
  addShape: (x, y, z, size, type) =>
    set((state) => ({
      shapes: [
        ...state.shapes,
        { id: nanoid(), position: [x, y, z], size: size, type: type, group: null, radiusX: 5, radiusY: 5, radiusZ: 5, speed: 1, rotation: [0, 0, 0], rotateReverse: false, color: 'gray', name: 'New Shape' },
      ],
    })),
  updateShape: (id, newProperties) =>
    set((state) => ({
      shapes: state.shapes.map((shape) =>
        shape.id === id ? { ...shape, ...newProperties } : shape
      ),
    })),
  deleteShape: (id) =>
    set((state) => ({
      shapes: state.shapes.filter((shape) => shape.id !== id),
    })),
  addToGroup: (shapeId, groupId) =>
    set((state) => ({
      shapes: state.shapes.map((shape) =>
        shape.id === shapeId ? { ...shape, group: groupId } : shape
      ),
    })),
  clearShapes: () =>
    set(() => ({
      shapes: [],
    })),
  addShapeWithId: (id, x, y, z, size, type, group, radiusX, radiusY, radiusZ, speed, rotation, rotateReverse, color, name) =>
    set((state) => {
      // Check if ID already exists
      const existingShape = state.shapes.find((shape) => shape.id === id);
      if (existingShape) {
        console.warn(`Shape with ID ${id} already exists.`);
        return state;
      }

      // Add the new shape
      return {
        shapes: [
          ...state.shapes,
          { id, position: [x, y, z], size, type, group, radiusX, radiusY, radiusZ, speed, rotation, rotateReverse, color, name },
        ],
      };
    }),
}));
