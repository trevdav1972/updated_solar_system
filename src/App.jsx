// import { Canvas } from "@react-three/fiber";
// import { Physics } from "@react-three/rapier";
// import { Suspense, useState } from "react";
// import Scene from "./scene/Scene";
// import SideBar from "./UI/SideBar";
// import RenderShape from "./scene/objects/RenderShape";


// const App = () => {
//   const [selectedShapeId, setSelectedShapeId] = useState(null);

//   return (
//     <div style={{ height: '98vh', width: '100%', position: 'relative' }}>
//       <Canvas style={{ background: 'black' }}>
//         <Suspense fallback={null}>
//           <Physics debug>
//             <ambientLight />
//             <Scene />
//             <RenderShape selectedShapeId={selectedShapeId} />
//           </Physics>
//         </Suspense>
//       </Canvas>
//       <SideBar onShapeSelected={setSelectedShapeId} />
//     </div>
//   );
// };

// export default App;







// import { Canvas } from "@react-three/fiber";
// import { Physics } from "@react-three/rapier";
// import { Suspense, useState } from "react";
// import { VRButton, XR, Controllers, Hands } from '@react-three/xr';
// import Scene from "./scene/Scene";
// import SideBar from "./UI/SideBar";
// import RenderShape from "./scene/objects/RenderShape";

// const App = () => {
//   const [selectedShapeId, setSelectedShapeId] = useState(null);


//   return (
//     <div style={{ height: '98vh', width: '100%', position: 'relative' }}>

//       <VRButton />
//       <Canvas style={{ background: 'black' }}>
//         <Suspense fallback={null}>
//           <Physics debug>
//             <ambientLight />
//             <XR>
//               <Scene />
//               <RenderShape selectedShapeId={selectedShapeId} />
//               <Controllers />
//               <Hands />
//             </XR>
//           </Physics>
//         </Suspense>
//       </Canvas>
//       <SideBar onShapeSelected={setSelectedShapeId} />
//     </div>
//   );
// };

// export default App;





import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Suspense, useState } from "react";
import { VRButton, XR, Controllers, Hands } from '@react-three/xr';
import Scene from "./scene/Scene";

import SideBar from "./UI/SideBar";
import RenderShape from "./scene/objects/RenderShape";
import LanguageScene from "./scene/lagguageLearning/LanguageScene";



const App = () => {
  const [selectedShapeId, setSelectedShapeId] = useState(null);
  const [activeScene, setActiveScene] = useState('scene1'); // State to manage active scene

  return (
    <div style={{ height: '98vh', width: '100%', position: 'relative' }}>
      <div className="tabs" style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
        <button onClick={() => setActiveScene('scene1')} style={{ marginRight: '10px' }}>
          Scene 1
        </button>
        <button onClick={() => setActiveScene('scene2')}>
          Scene 2
        </button>
      </div>
      <VRButton />
      <Canvas style={{ background: 'black' }}>
        <Suspense fallback={null}>
          <Physics debug>
            <ambientLight />
            <XR>
              {activeScene === 'scene1' ? (
                <>
                  <Scene />
                  <RenderShape selectedShapeId={selectedShapeId} />
                </>
              ) : (
                <LanguageScene />
              )}
              <Controllers />
              <Hands />
            </XR>
          </Physics>
        </Suspense>
      </Canvas>
      <SideBar onShapeSelected={setSelectedShapeId} />
    </div>
  );
};

export default App;
