// // Works perfectly
// import React, { useState } from 'react';
// import { useShapeStorage } from '../storage/addShape';
// import './sidebar.css';

// const PlanetControls = ({ onShapeSelected }) => {
//   const shapes = useShapeStorage((state) => state.shapes);
//   const addShape = useShapeStorage((state) => state.addShape);
//   const updateShape = useShapeStorage((state) => state.updateShape);
//   const deleteShape = useShapeStorage((state) => state.deleteShape);
//   const clearShapes = useShapeStorage((state) => state.clearShapes);
//   const addToGroup = useShapeStorage((state) => state.addToGroup);

//   const [selectedShape, setSelectedShape] = useState(null);
//   const [shapeProperties, setShapeProperties] = useState({});
//   const [groupShape, setGroupShape] = useState('');

//   const handleSelectShape = (shape) => {
//     if (selectedShape === shape.id) {
//       // Unselect if already selected
//       setSelectedShape(null);
//       setShapeProperties({});
//       if (onShapeSelected) {
//         onShapeSelected(null);
//       }
//     } else {
//       // Select shape
//       setSelectedShape(shape.id);
//       setShapeProperties(shape);
//       if (onShapeSelected) {
//         onShapeSelected(shape.id);
//       }
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setShapeProperties({
//       ...shapeProperties,
//       [name]: type === 'checkbox' ? checked : Array.isArray(shapeProperties[name]) ? value.split(',').map(Number) : value
//     });
//   };

//   const handleUpdateShape = () => {
//     updateShape(selectedShape, shapeProperties);
//   };

//   const handleDeleteShape = () => {
//     deleteShape(selectedShape);
//     setSelectedShape(null);
//     setShapeProperties({});
//     if (onShapeSelected) {
//       onShapeSelected(null);
//     }
//   };

//   const handleAddToGroup = () => {
//     addToGroup(selectedShape, groupShape);
//   };

//   const handleClearShapes = () => {
//     clearShapes();
//     setSelectedShape(null);
//     setShapeProperties({});
//     if (onShapeSelected) {
//       onShapeSelected(null);
//     }
//   };

//   return (
//     <div className="planet-controls">
//       <button onClick={() => addShape(1, 1, 1, [1, 32, 32], 'dynamic')}>
//         Add Shape
//       </button>
//       <button onClick={handleClearShapes}>
//         Clear All
//       </button>
//       <ul>
//         {shapes.map((shape) => (
//           <li
//             key={shape.id}
//             onClick={() => handleSelectShape(shape)}
//             style={{ backgroundColor: selectedShape === shape.id ? 'lightgrey' : 'initial' }}
//           >
//             {shape.name}
//           </li>
//         ))}
//       </ul>
//       {selectedShape && (
//         <div>
//           <h3>Edit Shape</h3>
//           <label>
//             Name:
//             <input
//               name="name"
//               value={shapeProperties.name || ''}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Position:
//             <input
//               name="position"
//               value={shapeProperties.position ? shapeProperties.position.join(',') : ''}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Size:
//             <input
//               name="size"
//               value={shapeProperties.size ? shapeProperties.size.join(',') : ''}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Type:
//             <select
//               name="type"
//               value={shapeProperties.type || 'dynamic'}
//               onChange={handleInputChange}
//             >
//               <option value="fixed">Static</option>
//               <option value="dynamic">Dynamic</option>
//             </select>
//           </label>
//           <br />
//           <label>
//             Radius:
//             <input
//               name="radius"
//               type="number"
//               value={shapeProperties.radius || 5}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Speed:
//             <input
//               name="speed"
//               type="number"
//               value={shapeProperties.speed || 1}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Rotation:
//             <input
//               name="rotation"
//               value={shapeProperties.rotation ? shapeProperties.rotation.join(',') : '0,0,0'}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Rotate Reverse:
//             <input
//               name="rotateReverse"
//               type="checkbox"
//               checked={shapeProperties.rotateReverse || false}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Color:
//             <input
//               name="color"
//               type="color"
//               value={shapeProperties.color || '#ff0000'}
//               onChange={handleInputChange}
//             />
//           </label>
//           <br />
//           <label>
//             Group:
//             <select
//               name="group"
//               value={groupShape}
//               onChange={(e) => setGroupShape(e.target.value)}
//             >
//               <option value="">None</option>
//               {shapes.map((shape) => (
//                 <option key={shape.id} value={shape.id}>
//                   {shape.name}
//                 </option>
//               ))}
//             </select>
//           </label>
//           <br />
//           <button onClick={handleUpdateShape}>
//             Update Shape
//           </button>
//           <button onClick={handleDeleteShape}>
//             Delete Shape
//           </button>
//           <button onClick={handleAddToGroup}>
//             Add to Group
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PlanetControls;



import React, { useState } from 'react';
import { useShapeStorage } from '../storage/addShape';
import './sidebar.css';

const PlanetControls = ({ onShapeSelected }) => {
  const shapes = useShapeStorage((state) => state.shapes);
  const addShape = useShapeStorage((state) => state.addShape);
  const updateShape = useShapeStorage((state) => state.updateShape);
  const deleteShape = useShapeStorage((state) => state.deleteShape);
  const clearShapes = useShapeStorage((state) => state.clearShapes);
  const addToGroup = useShapeStorage((state) => state.addToGroup);

  const [selectedShape, setSelectedShape] = useState(null);
  const [shapeProperties, setShapeProperties] = useState({});
  const [groupShape, setGroupShape] = useState('');

  const handleSelectShape = (shape) => {
    if (selectedShape === shape.id) {
      // Unselect if already selected
      setSelectedShape(null);
      setShapeProperties({});
      if (onShapeSelected) {
        onShapeSelected(null);
      }
    } else {
      // Select shape
      setSelectedShape(shape.id);
      setShapeProperties(shape);
      if (onShapeSelected) {
        onShapeSelected(shape.id);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setShapeProperties({
      ...shapeProperties,
      [name]: type === 'checkbox' ? checked : Array.isArray(shapeProperties[name]) ? value.split(',').map(Number) : value
    });
  };

  const handleUpdateShape = () => {
    updateShape(selectedShape, shapeProperties);
  };

  const handleDeleteShape = () => {
    deleteShape(selectedShape);
    setSelectedShape(null);
    setShapeProperties({});
    if (onShapeSelected) {
      onShapeSelected(null);
    }
  };

  const handleAddToGroup = () => {
    addToGroup(selectedShape, groupShape);
  };

  const handleClearShapes = () => {
    clearShapes();
    setSelectedShape(null);
    setShapeProperties({});
    if (onShapeSelected) {
      onShapeSelected(null);
    }
  };

  return (
    <div className="planet-controls">
      <button onClick={() => addShape(1, 1, 1, 'dynamic')}>
        Add Shape
      </button>
      <button onClick={handleClearShapes}>
        Clear All
      </button>
      <ul>
        {shapes.map((shape) => (
          <li
            key={shape.id}
            onClick={() => handleSelectShape(shape)}
            style={{ backgroundColor: selectedShape === shape.id ? 'lightgrey' : 'initial' }}
          >
            {shape.name}
          </li>
        ))}
      </ul>
      {selectedShape && (
        <div>
          <h3>Edit Shape</h3>
          <label>
            Name:
            <input
              name="name"
              value={shapeProperties.name || ''}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Position:
            <input
              name="position"
              value={shapeProperties.position ? shapeProperties.position.join(',') : ''}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Size:
            <input
              name="size"
              value={shapeProperties.size ? shapeProperties.size.join(',') : ''}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Type:
            <select
              name="type"
              value={shapeProperties.type || 'dynamic'}
              onChange={handleInputChange}
            >
              <option value="fixed">Static</option>
              <option value="dynamic">Dynamic</option>
            </select>
          </label>
          <br />
          <label>
            Radius X:
            <input
              name="radiusX"
              type="number"
              value={shapeProperties.radiusX || 5}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Radius Y:
            <input
              name="radiusY"
              type="number"
              value={shapeProperties.radiusY || 5}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Radius Z:
            <input
              name="radiusZ"
              type="number"
              value={shapeProperties.radiusZ || 5}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Speed:
            <input
              name="speed"
              type="number"
              value={shapeProperties.speed || 1}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Rotation:
            <input
              name="rotation"
              value={shapeProperties.rotation ? shapeProperties.rotation.join(',') : '0,0,0'}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Rotate Reverse:
            <input
              name="rotateReverse"
              type="checkbox"
              checked={shapeProperties.rotateReverse || false}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Color:
            <input
              name="color"
              type="color"
              value={shapeProperties.color || '#ff0000'}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Group:
            <select
              name="group"
              value={groupShape}
              onChange={(e) => setGroupShape(e.target.value)}
            >
              <option value="">None</option>
              {shapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.name}
                </option>
              ))}
            </select>
          </label>
          <br />
          <button onClick={handleUpdateShape}>
            Update Shape
          </button>
          <button onClick={handleDeleteShape}>
            Delete Shape
          </button>
          <button onClick={handleAddToGroup}>
            Add to Group
          </button>
        </div>
      )}
    </div>
  );
};

export default PlanetControls;
